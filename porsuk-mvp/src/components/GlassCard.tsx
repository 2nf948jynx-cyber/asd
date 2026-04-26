import { PropsWithChildren } from "react";
import { StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";

type GlassCardProps = PropsWithChildren<{ style?: StyleProp<ViewStyle> }>;

export function GlassCard({ children, style }: GlassCardProps) {
  const { colors } = useAppTheme();
  return (
    <View style={[styles.card, { borderColor: colors.border, backgroundColor: "rgba(17, 24, 39, 0.72)" }, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 18,
    padding: 14
  }
});
