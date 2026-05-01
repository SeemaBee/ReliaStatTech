import { useTheme } from "common/helperFunctions";
import { StyleSheet } from "react-native";
import { Metrics } from "theme/metrics";
import { FontFamily, FontSizes } from "theme/typography";

const useStyles = () => {
  const theme = useTheme();
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    headerContainer: {
      width: "100%",
      height: Metrics._60,
      paddingHorizontal: Metrics._16,
      flexDirection: "row",
      alignItems: "center",
      gap: Metrics._8,
    },
    title: {
      fontSize: FontSizes._22,
      fontFamily: FontFamily.interTightMedium,
    },
    subTitle: {
      color: theme.black3,
      marginBottom: Metrics._24,
    },
    subContainer: {
      padding: Metrics._16,
    },
    errorBox: {
      width: "100%",
      marginTop: Metrics._15,
      alignItems: "flex-end",
    },
    error: {
      fontSize: FontSizes._10,
      color: theme.error,
    },
    forgotContainer: {
      alignSelf: "center",
      marginTop: Metrics._20,
    },
    logoutLabel: {
      fontFamily: FontFamily.interTightMedium,
      textDecorationLine: "underline",
    },
  });
};

export default useStyles;
