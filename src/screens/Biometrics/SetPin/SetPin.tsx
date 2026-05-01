import { Keyboard, TouchableOpacity, View } from "react-native";
import React from "react";
import useStyles from "./SetPin.styles";
import { AppNavigationProp } from "common/types/navigationTypes";
import CustomText from "common/components/text";
import Container from "common/components/container";
import { Formik } from "formik";
import { PinValidationSchema } from "utils/validationSchemas";
import OTPInput from "common/components/otpInut";
import Button from "common/components/button";
import { LocalDB } from "services/database";
import { useTranslation } from "react-i18next";

interface Props {
  navigation: AppNavigationProp<"SetPin">;
}

const SetPin = ({ navigation }: Props) => {
  const styles = useStyles();
  const { t } = useTranslation();

  const handlePinComplete = async (values: any, resetForm: any) => {
    Keyboard.dismiss();
    await LocalDB.setItem("userPIN", values.pin);
    navigation.reset({
      index: 0,
      routes: [{ name: "DashboardNavigation" }],
    });
  };
  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <CustomText style={styles.title}>{t("auth.setPin")}</CustomText>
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
      </Container>
    </View>
  );
};

export default SetPin;
