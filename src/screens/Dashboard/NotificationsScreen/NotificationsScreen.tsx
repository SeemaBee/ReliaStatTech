import { FlatList, View } from "react-native";
import React from "react";
import CustomText from "common/components/text";
import { AppNavigationProp } from "common/types/navigationTypes";
import useStyles from "./NotificationsScreen.styles";
import Header from "common/components/header";
import { useTranslation } from "react-i18next";
import NotificationItem from "common/components/NotificationItem";
import ListEmptyComponent from "common/components/listEmptyComponent";

type Props = {
  navigation: AppNavigationProp<"Home">;
};

const NotificationsScreen: React.FC<Props> = ({ navigation }) => {
  const styles = useStyles();
  const { t } = useTranslation();
  const data = [
    {
      title: "Delivered",
      message: "Your order has been delivered successfully!",
      time: "2 hour ago",
    },
    {
      title: "On the way",
      message: "Your order is nearing its destination.",
      time: "4 hour ago",
    },
    {
      title: "Delivered",
      message: "Your order has been delivered successfully!",
      time: "2 days ago",
    },
  ];
  return (
    <View style={styles.container}>
      <Header
        title={t("notification.title")}
        onBackPress={() => navigation.goBack()}
        style={styles.headerStyle}
      />
      <FlatList
        data={data}
        renderItem={({ item, index }) => (
          <NotificationItem item={item} index={index} />
        )}
        keyExtractor={(item, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
        ListEmptyComponent={() => (
          <ListEmptyComponent title="Notifications not found" />
        )}
      />
    </View>
  );
};

export default NotificationsScreen;
