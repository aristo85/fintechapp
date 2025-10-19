import React from "react";
import { View, StyleSheet, Image } from "react-native";
import { AppText } from "../ui/AppText";
import { colors } from "../theme/colors";

interface Props {
  name: string;
  category: string;
  amount: string;
  date: string;
  icon: any;
}

const getCategoryColor = (category: string): string => {
  const colorMap: { [key: string]: string } = {
    Food: colors.orangeVivid,
    Entertainment: colors.orangeSoft,
    "Money Transfer": colors.orange,
    Travel: colors.orangeCoral,
    Shopping: colors.orangeAmber,
    default: colors.orange,
  };
  return colorMap[category] || colorMap.default;
};

export const TransactionItem: React.FC<Props> = ({
  name,
  category,
  amount,
  date,
  icon,
}) => (
  <View style={styles.container}>
    <Image source={icon} style={styles.icon} />
    <View style={{ flex: 1 }}>
      <AppText style={styles.name}>{name}</AppText>
      <View style={styles.categoryContainer}>
        <View
          style={[styles.dot, { backgroundColor: getCategoryColor(category) }]}
        />
        <AppText style={styles.category}>{category}</AppText>
      </View>
    </View>
    <View style={{ alignItems: "flex-end" }}>
      <AppText style={styles.amount}>{amount}</AppText>
      <AppText style={styles.date}>{date}</AppText>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    marginVertical: 6,
  },
  icon: { width: 36, height: 36, borderRadius: 18, marginRight: 12 },
  name: { fontWeight: "600", fontSize: 15 },
  categoryContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 2,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  category: { color: colors.gray, fontSize: 13 },
  amount: { fontWeight: "600", fontSize: 15 },
  date: { color: colors.gray, fontSize: 12 },
});
