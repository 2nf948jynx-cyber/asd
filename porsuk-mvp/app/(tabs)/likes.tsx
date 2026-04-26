import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useAppTheme } from "@/theme/ThemeProvider";
import { mockLikes } from "@/data/mockLikes";
import { useCurrentUserStore } from "@/state/userStore";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function LikesScreen() {
  const { colors } = useAppTheme();
  const { plan } = useCurrentUserStore();
  const isPremium = plan !== "free";

  return (
    <AppScreen>
      <View style={styles.root}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Seni Begenenler</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Premium ile tum begenileri ac ve hizli esles.
      </Text>

      {isPremium ? (
        mockLikes.map((like) => (
          <GlassCard key={like.id} style={styles.card}>
            <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>{like.name}</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{`${like.university} • ${like.distance}`}</Text>
            <Text style={{ color: colors.accent, marginTop: 8 }}>{like.time}</Text>
          </GlassCard>
        ))
      ) : (
        <>
          {mockLikes.map((like) => (
            <GlassCard key={like.id} style={styles.card}>
              <Text style={{ color: colors.textPrimary, fontWeight: "800" }}>Gizli Profil</Text>
              <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{`${like.age} yas • ${like.distance}`}</Text>
              <Text style={{ color: colors.accent, marginTop: 8 }}>{like.time}</Text>
            </GlassCard>
          ))}
          <GlassCard style={styles.lockCard}>
            <Text style={{ color: colors.textPrimary, fontSize: 18, fontWeight: "800" }}>Tum detayi ac</Text>
            <Text style={{ color: colors.textSecondary, marginTop: 8, textAlign: "center" }}>
              Isim ve tam profil bilgileri Premium ile gorunur.
            </Text>
            <PrimaryButton label="Premium'u ac" onPress={() => router.push("/(tabs)/premium")} />
          </GlassCard>
        </>
      )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 58, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: "800" },
  subtitle: { marginTop: 8, fontSize: 15 },
  lockCard: { marginTop: 18, borderWidth: 1, borderRadius: 16, padding: 18, alignItems: "center" },
  card: { marginTop: 12, borderWidth: 1, borderRadius: 14, padding: 14 },
  cta: { marginTop: 16, alignItems: "center", paddingVertical: 14, borderRadius: 12 },
  ctaText: { color: "#111827", fontWeight: "800" }
});
