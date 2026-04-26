import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";
import { useCurrentUserStore } from "@/state/userStore";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";
import { purchasePackage } from "@/services/subscriptionService";

export default function ProfileScreen() {
  const { colors } = useAppTheme();
  const { currentUser, updateProfile, setPlan } = useCurrentUserStore();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name ?? "");
  const [age, setAge] = useState(String(currentUser?.age ?? 18));
  const [school, setSchool] = useState(currentUser?.university ?? "");
  const [bio, setBio] = useState(currentUser?.bio ?? "");
  const [status, setStatus] = useState(currentUser?.status ?? "");
  const [lookingFor, setLookingFor] = useState("Yeni insanlar ve kaliteli sohbet");
  const [instagram, setInstagram] = useState("");
  const [interestInput, setInterestInput] = useState("");
  const [interests, setInterests] = useState<string[]>(currentUser?.interests ?? []);

  const canSave = useMemo(() => bio.trim().length > 5 && name.trim().length > 1 && Number(age) >= 18, [bio, name, age]);
  const saveProfile = () => {
    if (!canSave) {
      Alert.alert("Eksik bilgi", "Isim, yas ve bio alanlarini kontrol et.");
      return false;
    }
    updateProfile({
      name: name.trim(),
      age: Number(age),
      university: school.trim() || "Eskisehir",
      bio: bio.trim(),
      status: `${status.trim()}${instagram.trim() ? ` • IG: ${instagram.trim()}` : ""}`,
      interests,
      prompts: [{ question: "Aradigim sey", answer: lookingFor.trim() || "Samimi ve eglenceli iletisim" }]
    });
    Alert.alert("Kaydedildi", "Profilin guncellendi.");
    return true;
  };

  return (
    <AppScreen>
      <ScrollView style={styles.root} contentContainerStyle={{ paddingBottom: 24 }}>
      <Text style={[styles.title, { color: colors.textPrimary }]}>Profilim</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Profilini guncelle ve daha iyi eslesmeler al.</Text>

      <Pressable
        onPress={() => {
          if (isEditing) {
            if (saveProfile()) {
              setIsEditing(false);
            }
            return;
          }
          setIsEditing(true);
        }}
      >
        <GlassCard style={styles.profileCard}>
          <Text style={[styles.cardName, { color: colors.textPrimary }]}>{name || "Isim ekle"}, {age}</Text>
          <Text style={{ color: colors.textSecondary, marginTop: 6 }}>{school || "Eskisehir"}</Text>
          <Text style={{ color: colors.textSecondary, marginTop: 6 }} numberOfLines={2}>{bio || "Bio ekle"}</Text>
          <Text style={{ color: colors.accent, marginTop: 10, fontWeight: "700" }}>
            {isEditing ? "Duzenlemeyi kapat" : "Duzenlemek icin karta dokun"}
          </Text>
        </GlassCard>
      </Pressable>

      <GlassCard style={styles.planInfoCard}>
        <Text style={[styles.planTitle, { color: colors.textPrimary }]}>Planini yukseltebilirsin</Text>
      </GlassCard>
      <GlassCard style={styles.planBox}>
        <Text style={[styles.planBoxTitle, { color: colors.textPrimary }]}>Premium - 50 TL / ay</Text>
        <Text style={{ color: colors.textSecondary, marginTop: 8 }}>
          Sinirsiz swipe + seni begenenleri tam gorme.
        </Text>
        <View style={{ marginTop: 12 }}>
          <PrimaryButton
            label="Premium'a gec"
            onPress={() => {
              purchasePackage("premium");
              setPlan("premium");
            }}
          />
        </View>
      </GlassCard>
      <GlassCard style={styles.planBox}>
        <Text style={[styles.planBoxTitle, { color: colors.textPrimary }]}>Premium+ - 100 TL / ay</Text>
        <Text style={{ color: colors.textSecondary, marginTop: 8 }}>
          Reklamsiz deneyim + haftalik boost + kuponlar.
        </Text>
        <View style={{ marginTop: 12 }}>
          <PrimaryButton
            label="Premium+ al"
            onPress={() => {
              purchasePackage("premium_plus");
              setPlan("premium_plus");
            }}
          />
        </View>
      </GlassCard>

      {isEditing && (
      <GlassCard>
      <Text style={[styles.label, { color: colors.textPrimary }]}>Isim</Text>
      <TextInput value={name} onChangeText={setName} style={[styles.input, { color: colors.textPrimary, borderColor: colors.border }]} />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Yas</Text>
      <TextInput
        value={age}
        onChangeText={setAge}
        keyboardType="number-pad"
        style={[styles.input, { color: colors.textPrimary, borderColor: colors.border }]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Okul</Text>
      <TextInput
        value={school}
        onChangeText={setSchool}
        placeholder="Opsiyonel"
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, { color: colors.textPrimary, borderColor: colors.border }]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Bio</Text>
      <TextInput
        value={bio}
        onChangeText={setBio}
        multiline
        style={[styles.input, styles.multiline, { color: colors.textPrimary, borderColor: colors.border }]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Durum</Text>
      <TextInput
        value={status}
        onChangeText={setStatus}
        style={[styles.input, { color: colors.textPrimary, borderColor: colors.border }]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Aradigim sey</Text>
      <TextInput
        value={lookingFor}
        onChangeText={setLookingFor}
        style={[styles.input, { color: colors.textPrimary, borderColor: colors.border }]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Instagram (opsiyonel)</Text>
      <TextInput
        value={instagram}
        onChangeText={setInstagram}
        placeholder="@kullaniciadi"
        placeholderTextColor={colors.textSecondary}
        style={[styles.input, { color: colors.textPrimary, borderColor: colors.border }]}
      />

      <Text style={[styles.label, { color: colors.textPrimary }]}>Ilgi Alanlari</Text>
      <View style={styles.row}>
        <TextInput
          value={interestInput}
          onChangeText={setInterestInput}
          placeholder="Orn: Konser"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, styles.grow, { color: colors.textPrimary, borderColor: colors.border }]}
        />
        <Pressable
          style={[styles.addBtn, { backgroundColor: colors.accent }]}
          onPress={() => {
            const value = interestInput.trim();
            if (!value) {
              return;
            }
            setInterests((prev) => (prev.includes(value) ? prev : [...prev, value]).slice(0, 8));
            setInterestInput("");
          }}
        >
          <Text style={styles.addText}>Ekle</Text>
        </Pressable>
      </View>

      <View style={styles.chips}>
        {interests.map((item) => (
          <Pressable
            key={item}
            style={[styles.chip, { borderColor: colors.border }]}
            onPress={() => setInterests((prev) => prev.filter((x) => x !== item))}
          >
            <Text style={{ color: colors.textSecondary }}>{item} x</Text>
          </Pressable>
        ))}
      </View>
      </GlassCard>
      )}

      {isEditing && (
      <View style={{ marginTop: 18 }}>
        <PrimaryButton
          label="Kaydet"
          disabled={!canSave}
          onPress={saveProfile}
        />
      </View>
      )}
      </ScrollView>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingTop: 58, paddingHorizontal: 16 },
  title: { fontSize: 28, fontWeight: "800" },
  subtitle: { marginTop: 8, fontSize: 15 },
  profileCard: { marginTop: 14 },
  cardName: { fontSize: 22, fontWeight: "800" },
  planInfoCard: { marginTop: 12 },
  planTitle: { fontSize: 18, fontWeight: "800" },
  planBox: { marginTop: 10 },
  planBoxTitle: { fontSize: 17, fontWeight: "800" },
  label: { marginTop: 16, marginBottom: 8, fontSize: 14, fontWeight: "700" },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10 },
  multiline: { minHeight: 90, textAlignVertical: "top" },
  row: { flexDirection: "row", gap: 8 },
  grow: { flex: 1 },
  addBtn: { borderRadius: 12, paddingHorizontal: 14, alignItems: "center", justifyContent: "center" },
  addText: { color: "#111827", fontWeight: "800" },
  chips: { marginTop: 10, flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: { borderWidth: 1, borderRadius: 999, paddingVertical: 8, paddingHorizontal: 10 },
  saveBtn: { marginTop: 20, borderRadius: 12, alignItems: "center", paddingVertical: 14 },
  saveText: { color: "#111827", fontWeight: "800" }
});
