import { View, StyleSheet, Image } from "react-native";
import React from "react";
import CustomText from "./text";
import { useTheme } from "common/helperFunctions";
import { LightTheme } from "theme/colors";
import { Metrics } from "theme/metrics";
import { FontSizes } from "theme/typography";

interface NotificationsProp {
  item: {
    title: string;
    message: string;
    time: string;
  };
  index: number;
}

const NotificationItem = ({ item, index }: NotificationsProp) => {
  const theme = useTheme();
  const styles = getStyles(theme);
  return (
    <View key={index} style={styles.container}>
      <View style={styles.row}>
        <Image
          source={{
            uri: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=400",
          }}
          style={styles.notificationImage}
        />
        <View style={styles.content}>
          <CustomText>{item.title}</CustomText>
          <CustomText numberOfLines={1} style={styles.msgStyle}>
            {item.message}
          </CustomText>
        </View>
      </View>
      <CustomText style={styles.timeStyle}>{item.time}</CustomText>
    </View>
  );
};

export default NotificationItem;

const getStyles = (theme: typeof LightTheme) =>
  StyleSheet.create({
    container: {
      borderWidth: Metrics._1,
      marginBottom: Metrics._10,
      borderColor: theme.grey5,
      padding: Metrics._10,
      borderRadius: Metrics._10,
    },
    row: {
      flexDirection: "row",
    },
    notificationImage: {
      height: Metrics._40,
      width: Metrics._40,
      borderRadius: Metrics._20,
    },
    content: {
      marginLeft: Metrics._10,
      width: "85%",
    },
    msgStyle: {
      fontSize: FontSizes._12,
      color: theme.grey1,
    },
    timeStyle: {
      textAlign: "right",
      color: theme.grey1,
      fontSize: FontSizes._10,
    },
  });
