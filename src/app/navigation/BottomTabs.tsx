import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Image, StyleSheet, View, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../shared/theme/colors";
import { HomeStack } from "../../shared/components/HomeStack";
import { HistoryScreen } from "../screens/HistoryScreen";
import { ChatsScreen } from "../screens/ChatsScreen";
import { AnalyticsScreen } from "../screens/AnalyticsScreen";
import { PaymentsScreen } from "../screens/PaymentsScreen";

const Tab = createBottomTabNavigator();

export const BottomTabs = () => {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: [
            styles.tabBar,
            {
              paddingBottom:
                Platform.OS === "ios"
                  ? insets.bottom
                  : Math.max(insets.bottom, 16),
              height:
                57 +
                (Platform.OS === "ios"
                  ? insets.bottom
                  : Math.max(insets.bottom, 16)),
            },
          ],
          tabBarActiveTintColor: colors.orange,
          tabBarInactiveTintColor: colors.white,
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ color }) => (
              <Image
                source={require("../../../assets/tabs/home.png")}
                style={[styles.tabIcon, { tintColor: color }]}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Payments"
          component={PaymentsScreen}
          options={{
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ color }) => (
              <Image
                source={require("../../../assets/tabs/payments.png")}
                style={[styles.tabIcon, { tintColor: color }]}
              />
            ),
          }}
        />
        <Tab.Screen
          name="History"
          component={HistoryScreen}
          options={{
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ color }) => (
              <Image
                source={require("../../../assets/tabs/history.png")}
                style={[styles.tabIcon, { tintColor: color }]}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Analytics"
          component={AnalyticsScreen}
          options={{
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ color }) => (
              <Image
                source={require("../../../assets/tabs/analytics.png")}
                style={[styles.tabIcon, { tintColor: color }]}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Chats"
          component={ChatsScreen}
          options={{
            tabBarLabelStyle: styles.tabLabel,
            tabBarIcon: ({ color }) => (
              <Image
                source={require("../../../assets/tabs/chats.png")}
                style={[styles.tabIcon, { tintColor: color }]}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    width: 375,
    backgroundColor: colors.card,
    borderTopWidth: 0,
    justifyContent: "space-between",
    opacity: 1,
    paddingTop: 8,
    paddingRight: 16,
    paddingLeft: 16,
    alignSelf: "center",
  },
  tabLabel: {
    marginTop: 12,
    fontSize: 12,
  },
  tabIcon: {
    width: 20,
    height: 20,
  },
});
