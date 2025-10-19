import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { AppText } from "../ui/AppText";
import { colors } from "../theme/colors";

const tabs = ["All", "Payments", "System", "Delivery", "Travel"];

interface TabsHeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const TabsHeader: React.FC<TabsHeaderProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <TouchableOpacity key={tab} onPress={() => onTabChange(tab)}>
            <View style={[styles.tabWrapper, isActive && styles.activeTab]}>
              <AppText
                style={[
                  styles.tabText,
                  { color: isActive ? colors.orange : colors.tabInactive },
                ]}
              >
                {tab}
              </AppText>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingLeft: 16,
    paddingRight: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#1F1F1F",
    opacity: 1,
  },
  tabWrapper: {
    paddingBottom: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: colors.orange,
  },
  tabText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
