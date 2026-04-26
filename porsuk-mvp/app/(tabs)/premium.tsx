import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";
import { purchasePackage, restorePurchases } from "@/services/subscriptionService";
import { useCurrentUserStore } from "@/state/userStore";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function PremiumScreen() {
  const { colors } = useAppTheme();
  const { setPlan } = useCurrentUserStore();

  return (
    <AppScreen>
      <View style={styles.root}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Premium Planlar</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        RevenueCat ile yonetilecek abonelik yapisi.
      </Text>

      <GlassCard style={[styles.card, styles.premiumCard]}>
        <Text style={[styles.planName, { color: colors.textPrimary }]}>Premium - 50 TL / ay</Text>
        <Text style={{ color: colors.textSecondary, marginTop: 8 }}>Sinirsiz swipe + seni begenenleri gorme</Text>
        <PrimaryButton
          label="Premium'a gec"
          onPress={() => {
            purchasePackage("premium");
            setPlan("premium");
          }}
        />
      </GlassCard>

      <GlassCard style={[styles.card, styles.premiumPlusCard]}>
        <Text style={[styles.planName, { color: colors.textPrimary }]}>Premium+ - 100 TL / ay</Text>
        <Text style={{ color: colors.textSecondary, marginTop: 8 }}>
          Reklamsiz deneyim + haftalik boost + anlasmali kafe kuponlari
        </Text>
        <PrimaryButton
          label="Premium+ al"
          onPress={() => {
            purchasePackage("premium_plus");
            setPlan("premium_plus");
          }}
        />
      </GlassCard>

      <Pressable style={[styles.restore, { borderColor: colors.border }]} onPress={restorePurchases}>
        <Text style={{ color: colors.textSecondary }}>Satin alimlari geri yukle</Text>
      </Pressable>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 58, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: "800" },
  subtitle: { marginTop: 8, fontSize: 15 },
  card: { marginTop: 16, borderWidth: 1, borderRadius: 16, padding: 18 },
  premiumCard: { minHeight: 180 },
  premiumPlusCard: { minHeight: 180 },
  planName: { fontSize: 18, fontWeight: "800" },
  button: { marginTop: 12, borderRadius: 12, alignItems: "center", paddingVertical: 12 },
  buttonText: { color: "#111827", fontWeight: "800" },
  restore: { marginTop: 14, borderWidth: 1, borderRadius: 12, alignItems: "center", paddingVertical: 12 }
});
