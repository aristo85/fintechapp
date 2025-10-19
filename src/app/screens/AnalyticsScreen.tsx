import React from "react";
import { View, StyleSheet } from "react-native";
import { AppText } from "../../shared/ui/AppText";
import { colors } from "../../shared/theme/colors";
import { SafeAreaView } from "react-native-safe-area-context";

export const AnalyticsScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <AppText style={styles.text}>Analytics Screen</AppText>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  text: {
    color: colors.white,
    fontSize: 20,
    fontWeight: "600",
  },
});
