import { useMemo, useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import { registerUser } from "@/services/authService";
import { useAppTheme } from "@/theme/ThemeProvider";
import { AppScreen } from "@/components/AppScreen";
import { GlassCard } from "@/components/GlassCard";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function RegisterScreen() {
  const { colors } = useAppTheme();
  const [name, setName] = useState("");
  const [age, setAge] = useState("20");
  const [university, setUniversity] = useState("");
  const [photoUrl1, setPhotoUrl1] = useState("");
  const [photoUrl2, setPhotoUrl2] = useState("");
  const [bio, setBio] = useState("");
  const [interestInput, setInterestInput] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [promptAnswer, setPromptAnswer] = useState("");
  const canContinue = useMemo(
    () =>
      name.trim().length > 1 &&
      Number(age) >= 18,
    [name, age]
  );

  const onContinue = async () => {
    try {
      await registerUser({
        name: name.trim(),
        age: Number(age),
        university,
        photoUrls: [photoUrl1.trim(), photoUrl2.trim()].filter(Boolean),
        bio: bio.trim() || "Eskişehir'de yeni insanlarla tanismak istiyorum.",
        interests: interests.length ? interests : ["Kahve", "Yuruyus"],
        promptAnswer: promptAnswer.trim() || "Porsuk kenarinda kahve molasi"
      });
      router.replace("/(tabs)/home");
    } catch (err) {
      Alert.alert("Kayit basarisiz", "Lutfen tekrar dene.");
    }
  };

  const pickPhoto = async (slot: 1 | 2) => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Izin gerekli", "Fotograf secmek icin galeri izni vermelisin.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8
    });
    if (result.canceled || !result.assets[0]?.uri) {
      return;
    }
    if (slot === 1) {
      setPhotoUrl1(result.assets[0].uri);
    } else {
      setPhotoUrl2(result.assets[0].uri);
    }
  };

  return (
    <AppScreen>
      <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Text style={[styles.header, { color: colors.textPrimary }]}>Porsuk'a hos geldin</Text>
      <Text style={[styles.subHeader, { color: colors.textSecondary }]}>
        Vibe'inle one cik. Profilini 1 dakikada tamamla.
      </Text>

      <GlassCard>
      <Input label="Isim" value={name} onChangeText={setName} />
      <Input label="Yas" value={age} onChangeText={setAge} keyboardType="number-pad" />
      <Input label="Okul (opsiyonel)" value={university} onChangeText={setUniversity} />
      <Input label="Profil fotografi URL" value={photoUrl1} onChangeText={setPhotoUrl1} />
      <Input label="2. fotograf URL (opsiyonel)" value={photoUrl2} onChangeText={setPhotoUrl2} />
      <View style={styles.photoButtons}>
        <Pressable style={[styles.galleryButton, { borderColor: colors.border }]} onPress={() => pickPhoto(1)}>
          <Text style={{ color: colors.textSecondary }}>Galeriden 1. foto sec</Text>
        </Pressable>
        <Pressable style={[styles.galleryButton, { borderColor: colors.border }]} onPress={() => pickPhoto(2)}>
          <Text style={{ color: colors.textSecondary }}>Galeriden 2. foto sec</Text>
        </Pressable>
      </View>
      <Input label="Kisa bio" value={bio} onChangeText={setBio} />

      <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>Ilgi Alanlari</Text>
      <View style={styles.interestRow}>
        <TextInput
          value={interestInput}
          onChangeText={setInterestInput}
          placeholder="Orn: Kahve"
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.interestInput,
            { backgroundColor: colors.bgSecondary, borderColor: colors.border, color: colors.textPrimary }
          ]}
        />
        <Pressable
          style={[styles.addButton, { backgroundColor: colors.accent }]}
          onPress={() => {
            if (!interestInput.trim()) {
              return;
            }
            setInterests((prev) =>
              prev.includes(interestInput.trim()) ? prev : [...prev, interestInput.trim()].slice(0, 6)
            );
            setInterestInput("");
          }}
        >
          <Text style={styles.buttonText}>Ekle</Text>
        </Pressable>
      </View>
      <View style={styles.chips}>
        {interests.map((item) => (
          <Pressable
            key={item}
            style={[styles.chip, { borderColor: colors.accent, backgroundColor: colors.bgSecondary }]}
            onPress={() => setInterests((prev) => prev.filter((x) => x !== item))}
          >
            <Text style={{ color: colors.textSecondary }}>{item} x</Text>
          </Pressable>
        ))}
      </View>

      <Input
        label="Prompt: Hafta sonu beni burada bulursun..."
        value={promptAnswer}
        onChangeText={setPromptAnswer}
      />
      </GlassCard>

      <PrimaryButton label="Devam et" onPress={onContinue} disabled={!canContinue} />
      {!canContinue && (
        <Text style={[styles.helper, { color: colors.textSecondary }]}>
          Devam etmek icin isim (en az 2 karakter) ve 18+ yas gerekli.
        </Text>
      )}
      </ScrollView>
    </AppScreen>
  );
}

type InputProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: "default" | "number-pad";
};

function Input({ label, value, onChangeText, keyboardType = "default" }: InputProps) {
  const { colors } = useAppTheme();
  return (
    <View style={styles.inputWrapper}>
      <Text style={[styles.fieldLabel, { color: colors.textPrimary }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        style={[
          styles.input,
          {
            backgroundColor: colors.bgSecondary,
            borderColor: colors.border,
            color: colors.textPrimary
          }
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: 20, paddingTop: 68 },
  header: { fontSize: 30, fontWeight: "800" },
  subHeader: { marginTop: 8, fontSize: 15, lineHeight: 22 },
  inputWrapper: { marginTop: 16 },
  fieldLabel: { marginBottom: 8, fontSize: 14, fontWeight: "700" },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 6 },
  photoButtons: { marginTop: 10, gap: 8 },
  galleryButton: {
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12
  },
  interestRow: { flexDirection: "row", gap: 8 },
  interestInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11
  },
  addButton: {
    borderRadius: 12,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center"
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  button: { marginTop: 28 },
  buttonText: { color: "#111827", fontSize: 16, fontWeight: "800" },
  helper: { marginTop: 10, fontSize: 12 }
});
