import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useAppTheme } from "@/theme/ThemeProvider";

export default function SplashScreen() {
  const { colors } = useAppTheme();

  useEffect(() => {
    const t = setTimeout(() => router.replace("/register"), 2000);
    return () => clearTimeout(t);
  }, []);

  return (
    <LinearGradient
      style={styles.container}
      colors={[colors.primary900, colors.primary700, colors.accent, colors.accentAlt]}
    >
      <View style={styles.logoCircle}>
        <Text style={styles.logoText}>P</Text>
      </View>
      <Text style={styles.title}>Porsuk</Text>
      <Text style={styles.subtitle}>Eskisehir'in en modern dating deneyimi</Text>
      <Text style={styles.caption}>Porsuk v2</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center"
  },
  logoText: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "800"
  },
  title: {
    marginTop: 16,
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "800"
  },
  subtitle: {
    marginTop: 8,
    color: "#E2E8F0",
    fontSize: 14
  },
  caption: {
    marginTop: 6,
    color: "#CBD5E1",
    fontSize: 12
  }
});
