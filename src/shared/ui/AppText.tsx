import React from "react";
import { Text, TextProps } from "react-native";
import { colors } from "../theme/colors";

export const AppText = ({ style, children, ...props }: TextProps) => (
  <Text
    {...props}
    style={[
      {
        color: colors.white,
        fontFamily: "System",
      },
      style,
    ]}
  >
    {children}
  </Text>
);
