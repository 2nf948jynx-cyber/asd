import { Pressable, StyleSheet, Text } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, disabled }: PrimaryButtonProps) {
  const { colors } = useAppTheme();
  return (
    <Pressable
      disabled={disabled}
      style={[
        styles.button,
        { backgroundColor: disabled ? colors.border : colors.accent, opacity: disabled ? 0.65 : 1 }
      ]}
      onPress={onPress}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderRadius: 14, alignItems: "center", paddingVertical: 14 },
  text: { color: "#111827", fontWeight: "900", fontSize: 15 }
});
