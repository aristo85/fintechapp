import React from "react";
import { View, StyleSheet, Image, TouchableOpacity } from "react-native";
import { AppText } from "../ui/AppText";
import { colors } from "../theme/colors";

interface Props {
  icon: any;
  label: string;
  onPress?: () => void;
}

export const CategoryItem: React.FC<Props> = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.container} onPress={onPress}>
    <Image source={icon} style={styles.icon} />

    <AppText style={styles.label}>{label}</AppText>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    width: 64,
    height: 64,
    alignItems: "center",
    gap: 8,
  },

  icon: {
    width: 24,
    height: 24,
    tintColor: colors.orange,
  },
  label: {
    fontSize: 14,
    color: colors.white,
  },
});
