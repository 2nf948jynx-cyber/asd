import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";
import { useCurrentUserStore } from "@/state/userStore";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";

const quickStatuses = [
  "Bugun Porsuk kenarindayim",
  "Doktorlar Caddesi'nde kahve iciyorum",
  "Adalar'da yuruyus",
  "Barlar Sokagi'nda aksam plani"
];

export default function StatusScreen() {
  const { colors } = useAppTheme();
  const { currentUser, setStatus } = useCurrentUserStore();
  const [draft, setDraft] = useState(currentUser?.status ?? "");

  return (
    <AppScreen>
      <View style={styles.root}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Anlik Durum</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Profilinde gorunecek Eskişehir anini paylas.
      </Text>

      <GlassCard>
      <TextInput
        value={draft}
        onChangeText={setDraft}
        placeholder="Ornek: Tepebasi'nda ders arasi"
        placeholderTextColor={colors.textSecondary}
        style={[
          styles.input,
          { backgroundColor: colors.bgSecondary, borderColor: colors.border, color: colors.textPrimary }
        ]}
      />
      <PrimaryButton label="Durumu kaydet" onPress={() => setStatus(draft.trim())} />

      <Text style={[styles.quickTitle, { color: colors.textPrimary }]}>Hizli oneriler</Text>
      <View style={styles.quickWrap}>
        {quickStatuses.map((status) => (
          <Pressable
            key={status}
            style={[styles.quickChip, { borderColor: colors.border, backgroundColor: colors.bgSecondary }]}
            onPress={() => setDraft(status)}
          >
            <Text style={{ color: colors.textSecondary }}>{status}</Text>
          </Pressable>
        ))}
      </View>
      </GlassCard>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 58, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: "800" },
  subtitle: { marginTop: 8, fontSize: 15, lineHeight: 22 },
  input: {
    marginTop: 16,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15
  },
  saveButton: { marginTop: 12, borderRadius: 14, alignItems: "center", paddingVertical: 14 },
  quickTitle: { marginTop: 24, marginBottom: 10, fontSize: 16, fontWeight: "700" },
  quickWrap: { gap: 8 },
  quickChip: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, paddingVertical: 10 }
});
