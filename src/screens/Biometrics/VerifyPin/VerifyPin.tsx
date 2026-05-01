import { Alert, Keyboard, TouchableOpacity, View } from "react-native";
import React from "react";
import CustomText from "common/components/text";
import useStyles from "../SetPin/SetPin.styles";
import Container from "common/components/container";
import { Formik } from "formik";
import { PinValidationSchema } from "utils/validationSchemas";
import OTPInput from "common/components/otpInut";
import Button from "common/components/button";
import { LocalDB } from "services/database";
import { AppNavigationProp } from "common/types/navigationTypes";
import { useLogout } from "utils/useLogout";
import { useTranslation } from "react-i18next";

interface Props {
  navigation: AppNavigationProp<"SetPin">;
}

const VerifyPin = ({ navigation }: Props) => {
  const styles = useStyles();
  const { t } = useTranslation();
  const { confirmLogout } = useLogout();

  const handlePinComplete = async (values: any, resetForm: any) => {
    Keyboard.dismiss();
    const storedPin = await LocalDB.getItem("userPIN");
    if (storedPin === values.pin) {
      navigation.reset({
        index: 0,
        routes: [{ name: "DashboardNavigation" }],
      });
    } else {
      Alert.alert(t("validation.invalid"), t("validation.wrong_pin"));
      resetForm();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <CustomText style={styles.title}>{t("auth.verifyPin")}</CustomText>
      </View>
      <Container contentStyle={styles.subContainer}>
        <CustomText style={styles.subTitle}>{t("auth.enterPin")}</CustomText>
        <Formik
          initialValues={{ pin: "" }}
          enableReinitialize={true}
          validationSchema={PinValidationSchema}
          onSubmit={(values, { resetForm }) =>
            handlePinComplete(values, resetForm)
          }
        >
          {({ setFieldValue, handleSubmit, errors, touched, values }) => (
            <>
              <OTPInput
                values={values.pin}
                onChange={(text: string) => setFieldValue("pin", text)}
                secureText={true}
              />
              {touched.pin && errors.pin ? (
                <View style={styles.errorBox}>
                  <CustomText style={styles.error}>{errors.pin}</CustomText>
                </View>
              ) : null}
              <Button title={t("action.submit")} onPress={handleSubmit} />
            </>
          )}
        </Formik>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.forgotContainer}
          onPress={confirmLogout}
        >
          <CustomText>
            {t("auth.forgotPin")}?{" "}
            <CustomText style={styles.logoutLabel}>
              {t("auth.logout")}
            </CustomText>
          </CustomText>
        </TouchableOpacity>
      </Container>
    </View>
  );
};

export default VerifyPin;
