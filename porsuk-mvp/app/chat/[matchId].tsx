import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useAppTheme } from "@/theme/ThemeProvider";
import { useMatchStore } from "@/state/matchStore";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function ChatScreen() {
  const { colors } = useAppTheme();
  const params = useLocalSearchParams<{ matchId: string }>();
  const { matches, messagesByMatch, sendMessage } = useMatchStore();
  const [message, setMessage] = useState("");

  const match = useMemo(() => matches.find((m) => m.id === params.matchId), [matches, params.matchId]);
  const messages = messagesByMatch[params.matchId ?? ""] ?? [];

  return (
    <AppScreen>
      <View style={styles.root}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>{match?.name ?? "Sohbet"}</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 12, gap: 8 }}
        renderItem={({ item }) => (
          <View style={[styles.bubble, { backgroundColor: item.from === "me" ? colors.accent : colors.bgSecondary, alignSelf: item.from === "me" ? "flex-end" : "flex-start" }]}>
            <Text style={{ color: item.from === "me" ? "#111827" : colors.textSecondary }}>{item.body}</Text>
          </View>
        )}
        ListEmptyComponent={
          <GlassCard style={[styles.bubble, { backgroundColor: "rgba(17,24,39,0.72)" }]}>
            <Text style={{ color: colors.textSecondary }}>Sohbet basladi. Ilk mesaji gonder.</Text>
          </GlassCard>
        }
      />

      <View style={styles.composer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Mesaj yaz..."
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, { borderColor: colors.border, color: colors.textPrimary }]}
        />
        <PrimaryButton
          label="Gonder"
          onPress={() => {
            if (!params.matchId) {
              return;
            }
            sendMessage(params.matchId, message);
            setMessage("");
          }}
        />
      </View>
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 58, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: "800" },
  bubble: { borderRadius: 14, padding: 12, maxWidth: "78%" },
  composer: { paddingBottom: 24, gap: 10 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 12 },
  send: { borderRadius: 12, alignItems: "center", paddingVertical: 12 }
});
