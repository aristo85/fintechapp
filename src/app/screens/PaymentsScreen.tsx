import React from "react";
import { View, StyleSheet } from "react-native";
import { AppText } from "../../shared/ui/AppText";
import { colors } from "../../shared/theme/colors";
import { SafeAreaView } from "react-native-safe-area-context";

export const PaymentsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <AppText style={styles.text}>Payments Screen</AppText>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "600",
  },
});
