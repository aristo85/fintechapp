import React from "react";
import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import { AppText } from "../ui/AppText";
import { colors } from "../theme/colors";
import { useNavigation } from "@react-navigation/native";

export const NotificationHeader = () => {
  const navigation = useNavigation<any>();
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Image
          source={require("../../../assets/notification/back.png")}
          style={styles.icon}
        />
      </TouchableOpacity>
      <AppText style={styles.title}>Notifications</AppText>
      <TouchableOpacity>
        <Image
          source={require("../../../assets/notification/checkbox.png")}
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: colors.white,
  },
  title: {
    fontSize: 21,
    fontWeight: "500",
    color: colors.white,
  },
});
