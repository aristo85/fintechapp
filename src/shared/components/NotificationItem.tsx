import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { AppText } from "../ui/AppText";
import { colors } from "../theme/colors";

interface Props {
  avatar?: any;
  title: string;
  amount?: string;
  message?: string;
  account?: string;
  balance?: string;
  date: string;
  unread?: boolean;
  type?: string;
}

export const NotificationItem: React.FC<Props> = ({
  avatar,
  title,
  amount,
  message,
  account,
  balance,
  date,
  unread = false,
  type,
}) => (
  <View style={styles.container}>
    {avatar && <Image source={avatar} style={styles.avatar} />}

    <View style={styles.content}>
      <AppText style={styles.title}>{title}</AppText>
      {message && <AppText style={styles.msg}>{message}</AppText>}
      {amount && (
        <AppText
          style={[
            styles.amount,
            { color: amount.startsWith("+") ? colors.orange : colors.orange },
          ]}
        >
          {amount}
        </AppText>
      )}
      {account && (
        <View style={styles.detailsContainer}>
          <AppText style={styles.details}>Debit {account}</AppText>
          <AppText style={styles.details}>{balance}</AppText>
        </View>
      )}
      <AppText style={styles.date}>
        {type ? `${date}\u2022${type}` : date}
      </AppText>
    </View>

    {unread && <View style={styles.dot} />}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "transparent",
    borderRadius: 14,
    paddingVertical: 14,
    marginBottom: 12,
    position: "relative",
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 16,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: "500",
    fontSize: 14,
    lineHeight: 14 * 1.4,
  },
  msg: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 14 * 1.4,
    marginVertical: 4,
  },
  amount: {
    color: colors.textSecondary,
    fontWeight: "700",
    fontSize: 18,
    marginTop: 6,
  },

  date: { color: colors.gray700, fontSize: 12, marginTop: 4 },
  dot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 8,
    height: 8,
    borderRadius: 9999,
    backgroundColor: colors.orange,
  },
  detailsContainer: {
    marginTop: 4,
  },
  details: {
    color: colors.gray,
    fontSize: 12,
    lineHeight: 12 * 1.4,
  },
});
