import React from "react";
import { StyleSheet, View, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { AppText } from "../ui/AppText";
import { colors } from "../theme/colors";

interface Props {
  type: "debit" | "virtual";
  balance: string;
  last4: string;
}

export const BalanceCard: React.FC<Props> = ({ type, balance, last4 }) => {
  const isDebit = type === "debit";
  return (
    <LinearGradient
      colors={isDebit ? ["#FF7A00", "#FF4500"] : ["#404040", "#2A2A2A"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[styles.card, isDebit ? styles.shadow : null]}
    >
      <View style={styles.cardHeader}>
        <Image
          source={require("../../../assets/card-icon.png")}
          style={[styles.cardIcon, { tintColor: isDebit ? "#FFF" : "#888" }]}
        />
      </View>
      <AppText style={styles.balance}>${balance}</AppText>
      <AppText
        style={[styles.label, { color: isDebit ? "#FFE5CC" : colors.gray }]}
      >
        {isDebit ? "Debit" : "Virtual"} •• {last4}
      </AppText>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,

    justifyContent: "space-between",
    width: 142,
    height: 98,
    borderRadius: 16,
    flexDirection: "column",

    padding: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  shadow: {
    shadowColor: colors.orange,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  cardHeader: {
    alignItems: "flex-start",
  },
  cardIcon: {
    width: 26,
    height: 16,
  },
  balance: {
    fontSize: 18,
    fontWeight: "600",
    fontFamily: "Inter-Medium",
    marginTop: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: "400",
  },
});
