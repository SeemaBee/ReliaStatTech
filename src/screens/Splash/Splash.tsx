import React, { useCallback, useEffect } from "react";
import { View } from "react-native";
import { changeLanguage } from "common/helperFunctions";
import { AppNavigationProp } from "common/types/navigationTypes";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Language } from "common/types/types";
import useStyles from "./Splash.styles";
import { useDispatch } from "react-redux";
import { LocalDB } from "services/database";
import { logout, setToken, setUser } from "redux/features/authSlice";
import {
  checkBiometricAvailability,
  triggerBiometricPrompt,
} from "utils/biometrics";
import CustomText from "common/components/text";
import { Logo } from "assets/svg";
import { useTranslation } from "react-i18next";
import { checkTokenExpiryAPI, refreshTokenAPI } from "api/auth/authAPI";

type Props = {
  navigation: AppNavigationProp<"Splash">;
};

const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const styles = useStyles();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const checkLanguage = async () => {
    const lang = await AsyncStorage.getItem("language");
    if (lang && lang !== "en") changeLanguage(lang as Language);
  };

  useEffect(() => {
    checkLanguage();
  }, []);

  const refreshAccessToken = async (refreshToken: string) => {
    try {
      const res = await refreshTokenAPI(refreshToken);
      return res?.data;
    } catch (error: any) {
      return null;
    }
  };

  const isTokenExpired = async (token: string) => {
    try {
      await checkTokenExpiryAPI(token);
      return false;
    } catch (error: any) {
      if (error?.response?.status === 401) {
        return true;
      }
      return false;
    }
  };

  const checkLoggedIn = useCallback(async () => {
    try {
      const data = await LocalDB.getMany([
        "authToken",
        "refreshToken",
        "userData",
        "userPIN",
      ]);
      const token = data?.authToken;
      const refreshToken = data?.refreshToken;
      const userData = data?.userData;
      const userPIN = data?.userPIN;
      console.log(token, refreshToken);

      if (!token || !refreshToken) {
        return navigation.reset({
          index: 0,
          routes: [{ name: "OnboardingNavigation" }],
        });
      }
      let activeToken = token;

      if (await isTokenExpired(refreshToken)) {
        const newTokens = await refreshAccessToken(refreshToken);

        if (!newTokens || !newTokens?.access_token) {
          await LocalDB.clear();
          dispatch(logout());
          return navigation.reset({
            index: 0,
            routes: [{ name: "OnboardingNavigation" }],
          });
        }

        await LocalDB.setMany({
          refreshToken: newTokens?.refresh_token,
          authToken: newTokens?.access_token,
        });
        activeToken = newTokens?.access_token;
      }
      dispatch(setToken(activeToken));
      const parsedUser = userData ? JSON.parse(userData) : null;
      if (parsedUser) dispatch(setUser(parsedUser));
      if (!userPIN) {
        return navigation.reset({
          index: 0,
          routes: [{ name: "SetPin" }],
        });
      }

      const { available } = await checkBiometricAvailability();

      if (available) {
        const success = await triggerBiometricPrompt();
        if (success) {
          return navigation.reset({
            index: 0,
            routes: [{ name: "DashboardNavigation" }],
          });
        }
      }
      return navigation.reset({
        index: 0,
        routes: [{ name: "VerifyPin" }],
      });
    } catch (error) {
      console.error("Auth Check Error:", error);
      navigation.reset({
        index: 0,
        routes: [{ name: "OnboardingNavigation" }],
      });
    }
  }, [navigation, dispatch]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      checkLoggedIn();
    }, 2000);

    return () => clearTimeout(timeout);
  }, [checkLoggedIn]);

  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Logo />
        <View style={styles.underline} />
        <CustomText style={styles.subTitle}>
          {t("common.reliable_tracking")}. {"\n"}
          {t("common.secure_logistics")}.
        </CustomText>
      </View>
    </View>
  );
};

export default SplashScreen;
