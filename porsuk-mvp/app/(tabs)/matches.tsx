import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { useAppTheme } from "@/theme/ThemeProvider";
import { useMatchStore } from "@/state/matchStore";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";

export default function MatchesScreen() {
  const { colors } = useAppTheme();
  const { matches } = useMatchStore();

  return (
    <AppScreen>
      <View style={styles.root}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Eslestiklerin</Text>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: 14, gap: 10 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/chat/${item.id}`)}
          >
            <GlassCard style={styles.item}>
              <Text style={{ color: colors.textPrimary, fontWeight: "700" }}>{item.name}</Text>
              <Text style={{ color: colors.textSecondary, marginTop: 4 }}>{item.lastMessage || "Sohbet baslat"}</Text>
            </GlassCard>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={{ color: colors.textSecondary, marginTop: 18 }}>Henuz bir eslesme yok.</Text>}
      />
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 58, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: "800" },
  item: { borderWidth: 1, borderRadius: 14, padding: 14 }
});
