import React from "react";
import { View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../../shared/theme/colors";

interface SegmentedProgressProps {
  totalSegments?: number;
  completedSegments?: number;
  firstSegmentMultiplier?: number;
  height?: number;
}

export const SegmentedProgress: React.FC<SegmentedProgressProps> = ({
  totalSegments = 4,
  completedSegments = 3,
  firstSegmentMultiplier = 2,
  height = 8,
}) => {
  return (
    <View style={[styles.container, { height }]}>
      {Array.from({ length: totalSegments }).map((_, index) => (
        <View
          key={index}
          style={[
            styles.segmentWrapper,
            {
              flex: index === 0 ? firstSegmentMultiplier : 1,
              marginRight: index < totalSegments - 1 ? 2 : 0,
            },
          ]}
        >
          {index < completedSegments ? (
            <LinearGradient
              colors={getSegmentGradient(index)}
              style={[styles.segment, { height }]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          ) : (
            <View
              style={[
                styles.segment,
                {
                  height,
                  backgroundColor:
                    index === totalSegments - 1 ? "#FFE4C8" : colors.card,
                },
              ]}
            />
          )}
        </View>
      ))}
    </View>
  );
};

const getSegmentGradient = (index: number): readonly [string, string] => {
  switch (index) {
    case 0:
      return ["#CC3F02", "#CC3F02"] as const;
    case 1:
      return ["#FE5900", "#FE5900"] as const;
    case 2:
      return ["#FF9332", "#FF9332"] as const;
    case 3:
      return ["#FFD8A5", "#FFD8A5"] as const;
    default:
      return ["#FFD8A5", "#FFD8A5"] as const;
  }
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 24,
  },
  segmentWrapper: {
    borderRadius: 8,
    overflow: "hidden",
  },
  segment: {
    borderRadius: 8,
    width: "100%",
  },
});
