import React, { useState, useMemo } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppText } from "../../shared/ui/AppText";
import { TabsHeader } from "../../shared/components/TabsHeader";
import { NotificationItem } from "../../shared/components/NotificationItem";
import { colors } from "../../shared/theme/colors";
import { NotificationHeader } from "../../shared/components/NotificationHeader";

interface Notification {
  id: string;
  avatar: any;
  title: string;
  amount?: string;
  account?: string;
  balance?: string;
  message?: string;
  date: string;
  type: string;
  unread: boolean;
  section: string;
}

export const allNotifications: Notification[] = [
  {
    id: "1",
    avatar: require("../../../assets/notification/avatar.png"),
    title: "Received from Anna",
    amount: "+$110",
    account: "•• 4385",
    balance: "$4,098.12",
    date: "17 June 2025, 17:49",
    type: "Payments",
    unread: true,
    section: "Today, 17 JUNE",
  },
  {
    id: "2",
    avatar: require("../../../assets/notification/travelAvatar.png"),
    title: "See our limited offer!",
    message: "Would you like to visit new countries? Maybe it's your time!",
    date: "16 June 2025, 23:08",
    type: "Travel",
    unread: false,
    section: "Yesterday, 16 JUNE",
  },
  {
    id: "3",
    avatar: require("../../../assets/notification/sentToAvatar.png"),
    title: "Sent to •• 2041",
    amount: "-$14.62",
    account: "•• 4385",
    balance: "$3,987.5",
    date: "16 June 2025, 06:18",
    type: "Payments",
    unread: false,
    section: "Yesterday, 16 JUNE",
  },
  {
    id: "4",
    avatar: require("../../../assets/notification/newLogin.png"),
    title: "New login into account",
    message:
      "You have logged in from a new location: iOS 26.0.1 · 109.255.84.7 · Spain",
    date: "24 March 2025, 15:44",
    type: "Security",
    unread: false,
    section: "24 MARCH, 2025",
  },
];

export const NotificationsScreen = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredNotifications = useMemo(() => {
    if (activeTab === "All") {
      return allNotifications;
    }
    return allNotifications.filter(
      (notification) =>
        notification.type.toLowerCase() === activeTab.toLowerCase()
    );
  }, [activeTab]);

  const notificationsBySection = useMemo(() => {
    const sections: { [key: string]: Notification[] } = {};

    filteredNotifications.forEach((notification) => {
      if (!sections[notification.section]) {
        sections[notification.section] = [];
      }
      sections[notification.section].push(notification);
    });

    return sections;
  }, [filteredNotifications]);

  return (
    <SafeAreaView style={styles.container}>
      <NotificationHeader />
      <TabsHeader activeTab={activeTab} onTabChange={setActiveTab} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {Object.entries(notificationsBySection).map(
          ([section, notifications]) => (
            <View key={section}>
              <AppText style={styles.section}>{section}</AppText>
              {notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  avatar={notification.avatar}
                  title={notification.title}
                  amount={notification.amount}
                  account={notification.account}
                  balance={notification.balance}
                  message={notification.message}
                  date={notification.date}
                  type={notification.type}
                  unread={notification.unread}
                />
              ))}
              {notifications.length > 0 && (
                <View style={styles.sectionDivider} />
              )}
            </View>
          )
        )}

        {filteredNotifications.length === 0 && (
          <View style={styles.emptyState}>
            <AppText style={styles.emptyText}>
              No {activeTab.toLowerCase()} notifications
            </AppText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 16,
  },
  section: {
    color: colors.textSecondary,
    marginTop: 20,
    marginBottom: 8,
    fontFamily: "Inter",
    fontWeight: "600",
    fontStyle: "normal",
    fontSize: 12,
    lineHeight: 12,
    letterSpacing: 0,
    textTransform: "uppercase",
  },
  sectionDivider: {
    height: 1,
    backgroundColor: colors.sectionBorder,
    marginTop: 6,
  },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
  emptyText: {
    color: colors.tabInactive,
    fontSize: 16,
  },
});
