import { PropsWithChildren } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";

export function AppScreen({ children }: PropsWithChildren) {
  const { colors } = useAppTheme();

  return (
    <LinearGradient colors={[colors.primary900, colors.primary700, colors.bgPrimary]} style={styles.root}>
      <View style={styles.overlay}>{children}</View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  overlay: { flex: 1, backgroundColor: "rgba(3, 7, 18, 0.66)" }
});
