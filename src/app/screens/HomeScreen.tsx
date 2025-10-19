import React, { useMemo } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Progress from "react-native-progress";
import { AppText } from "../../shared/ui/AppText";
import { BalanceCard } from "../../shared/components/BalanceCard";
import { TransactionItem } from "../../shared/components/TransactionItem";
import { allNotifications } from "../screens/NotificationsScreen";
import { colors } from "../../shared/theme/colors";
import { CategoryItem } from "../../shared/components/CategoryItem";
import { SegmentedProgress } from "../../shared/components/SegmentedProgress";
import { StatusBar } from "expo-status-bar";
import { useNavigation } from "@react-navigation/native";
export const HomeScreen = () => {
  const navigation = useNavigation<any>();

  const unreadCount = useMemo(
    () => allNotifications.filter((n) => n.unread).length,
    []
  );
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#000" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.leftHeader}>
            <TouchableOpacity
              onPress={() => navigation.navigate("Notifications")}
            >
              <View style={styles.avatarContainer}>
                <Image
                  source={require("../../../assets/profile-icon.png")}
                  style={styles.avatarIcon}
                />
                {unreadCount > 0 && (
                  <View style={styles.unreadBadge}>
                    <AppText style={styles.badgeText}>
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </AppText>
                  </View>
                )}
              </View>
            </TouchableOpacity>

            <View style={styles.nameContainer}>
              <AppText style={styles.headerText}>Charlotte</AppText>
              <Image
                source={require("../../../assets/chevron-right.png")}
                style={styles.chevronIcon}
              />
            </View>
          </View>

          <TouchableOpacity>
            <Image
              source={require("../../../assets/qr-icon.png")}
              style={styles.qrIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.categoryRow}>
          <CategoryItem
            icon={require("../../../assets/travel.png")}
            label="Travel"
          />
          <CategoryItem
            icon={require("../../../assets/delivery.png")}
            label="Delivery"
          />
          <CategoryItem
            icon={require("../../../assets/bonuses.png")}
            label="Bonuses"
          />
          <CategoryItem
            icon={require("../../../assets/support.png")}
            label="Support"
          />
        </View>
        <View style={styles.cardsRow}>
          <BalanceCard type="debit" balance="4,098.12" last4="4385" />
          <BalanceCard type="virtual" balance="14.71" last4="9081" />
          <TouchableOpacity style={styles.addButton}>
            <Image
              source={require("../../../assets/plus.png")}
              style={styles.plusIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.expenseHeader}>
          <AppText style={styles.expenseTitle}>
            Expenses in <AppText style={styles.orangeText}>June</AppText>
          </AppText>
          <AppText style={styles.expenseAmount}>$5,091</AppText>
        </View>
        <SegmentedProgress
          totalSegments={4}
          completedSegments={3}
          firstSegmentMultiplier={2}
          height={8}
        />
        <AppText style={styles.sectionTitle}>Today</AppText>
        <TransactionItem
          name="Matthew Billson"
          category="Money Transfer"
          amount="$56.19"
          date="Jun 9, 12:08"
          icon={require("../../../assets/avatar.png")}
        />
        <AppText style={styles.sectionTitle}>Yesterday</AppText>
        <TransactionItem
          name="Starbucks"
          category="Food"
          amount="$122.47"
          date="Jun 8, 19:21"
          icon={require("../../../assets/starbucks.png")}
        />
        <TransactionItem
          name="Netflix"
          category="Entertainment"
          amount="$13.17"
          date="Jun 8, 08:53"
          icon={require("../../../assets/netflix.png")}
        />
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginBottom: 24,
    marginTop: 8,
  },

  leftHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatarContainer: {
    width: 36,
    height: 36,
    borderRadius: 9999,
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  avatarIcon: {
    width: 16,
    height: 16,
  },

  nameContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  headerText: {
    fontWeight: "500",
    fontFamily: "Inter",
    fontSize: 16,
    lineHeight: 16,
    letterSpacing: 0,
  },

  chevronIcon: {
    width: 4,
    height: 8,
    tintColor: colors.white,
  },

  qrIcon: { width: 20, height: 20 },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  cardsRow: {
    width: "100%",
    flexDirection: "row",
    marginBottom: 24,
    minHeight: 98,
    gap: 10,
  },
  addButton: {
    width: 40,
    height: 98,
    borderRadius: 16,
    padding: 12,
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    backgroundColor: colors.card,
    alignItems: "center",
  },
  plusIcon: { width: 16, height: 16 },
  expenseHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  orangeText: {
    color: colors.orange,
  },
  expenseTitle: { color: colors.white, fontSize: 21 },
  expenseAmount: { color: colors.white, fontWeight: "400", fontSize: 18 },
  sectionTitle: { fontSize: 16, fontWeight: "500", marginVertical: 12 },
  unreadBadge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "600",
  },
});
