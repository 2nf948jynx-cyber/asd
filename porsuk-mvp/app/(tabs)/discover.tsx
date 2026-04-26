import { useMemo, useState } from "react";
import { Dimensions, Image, ImageSourcePropType, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "@/theme/ThemeProvider";
import { AppScreen } from "@/components/AppScreen";
import { mockCandidates } from "@/data/mockCandidates";
import { createMatchIfMutual, swipeUser } from "@/services/swipeService";
import { SwipeDecision } from "@/types/models";

const CARD_WIDTH = (Dimensions.get("window").width - 16 * 2 - 10) / 2;

export default function DiscoverScreen() {
  const { colors } = useAppTheme();
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [statusText, setStatusText] = useState("");
  const places: { id: string; name: string; photo: ImageSourcePropType }[] = [
    {
      id: "porsuk",
      name: "Porsuk",
      photo: require("../../assets/places/porsuk.png")
    },
    {
      id: "espark",
      name: "Espark",
      photo: require("../../assets/places/espark.png")
    },
    {
      id: "barlar",
      name: "Barlar Sokagi",
      photo: require("../../assets/places/barlar.png")
    },
    {
      id: "cassaba",
      name: "Cassaba Modern",
      photo: require("../../assets/places/cassaba.png")
    }
  ];

  const placeUsers = useMemo(() => {
    if (!selectedPlace) {
      return [];
    }
    return mockCandidates.filter((c) => c.hangoutSpot === selectedPlace);
  }, [selectedPlace]);
  const currentUser = placeUsers[cardIndex];

  const onPickPlace = (placeId: string) => {
    setSelectedPlace(placeId);
    setCardIndex(0);
    setPhotoIndex(0);
    setStatusText("");
  };

  const onSwipe = (decision: SwipeDecision) => {
    if (!currentUser) {
      return;
    }
    swipeUser(currentUser.id, decision);
    if (decision === "like" && createMatchIfMutual(currentUser)) {
      setStatusText(`${currentUser.name} ile eslestin!`);
    } else {
      setStatusText("");
    }
    setCardIndex((prev) => prev + 1);
    setPhotoIndex(0);
  };

  const activePlaceLabel = places.find((p) => p.id === selectedPlace)?.name;

  return (
    <AppScreen>
      <View style={styles.root}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>Kesfet</Text>
        {!selectedPlace ? (
          <>
            <Text style={{ color: colors.textSecondary, marginBottom: 14 }}>Populer mekanlar</Text>
            <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
              {places.map((place) => (
                <Pressable
                  key={place.id}
                  style={[styles.placeCard, { borderColor: colors.border }]}
                  onPress={() => onPickPlace(place.id)}
                >
                  <Image source={place.photo} style={styles.placeImage} resizeMode="cover" />
                  <View style={styles.placeOverlay}>
                    <Text style={styles.placeTitle}>{place.name}</Text>
                  </View>
                </Pressable>
              ))}
            </ScrollView>
          </>
        ) : (
          <View style={[styles.matchArea, { borderColor: colors.border }]}>
            <View style={styles.matchHeader}>
              <Text style={[styles.matchTitle, { color: colors.textPrimary }]}>{activePlaceLabel}</Text>
              <Pressable
                style={[styles.backBtn, { borderColor: colors.border }]}
                onPress={() => setSelectedPlace(null)}
              >
                <Text style={{ color: colors.textSecondary }}>Mekanlara don</Text>
              </Pressable>
            </View>

            {currentUser ? (
              <View style={[styles.userCard, { borderColor: colors.border }]}>
                <Image source={{ uri: currentUser.photos[photoIndex] }} style={styles.userPhoto} />
                <View style={styles.dotRow}>
                  {currentUser.photos.map((photo, i) => (
                    <Pressable
                      key={`${photo}-${i}`}
                      style={[styles.dot, { backgroundColor: i === photoIndex ? colors.accent : colors.border }]}
                      onPress={() => setPhotoIndex(i)}
                    />
                  ))}
                </View>
                <Text style={[styles.userName, { color: colors.textPrimary }]}>{currentUser.name}, {currentUser.age}</Text>
                <Text style={{ color: colors.textSecondary, marginTop: 8 }}>{currentUser.bio}</Text>
                <View style={styles.swipeRow}>
                  <Pressable style={[styles.swipeBtn, { borderColor: colors.border }]} onPress={() => onSwipe("pass")}>
                    <Text style={{ color: colors.textSecondary }}>Pas</Text>
                  </Pressable>
                  <Pressable style={[styles.swipeBtn, { backgroundColor: colors.accent }]} onPress={() => onSwipe("like")}>
                    <Text style={{ color: "#111827", fontWeight: "800" }}>Begendim</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <View style={[styles.userCard, { borderColor: colors.border }]}>
                <Text style={{ color: colors.textSecondary }}>
                  {activePlaceLabel} bolgesinde daha fazla kullanici kalmadi.
                </Text>
              </View>
            )}
            {statusText ? <Text style={[styles.statusText, { color: colors.accent }]}>{statusText}</Text> : null}
          </View>
        )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 16, paddingTop: 58 },
  title: { fontSize: 28, fontWeight: "800" },
  grid: { gap: 10, paddingBottom: 24, flexDirection: "row", flexWrap: "wrap" },
  placeCard: { borderWidth: 1, borderRadius: 16, overflow: "hidden", width: CARD_WIDTH, height: CARD_WIDTH * 1.14 },
  placeImage: { width: "100%", height: "100%" },
  placeOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: "rgba(3,7,18,0.62)"
  },
  placeTitle: { color: "#fff", fontSize: 17, fontWeight: "800" },
  matchArea: { marginTop: 10, borderWidth: 1, borderRadius: 18, padding: 12 },
  matchHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 10 },
  matchTitle: { fontSize: 20, fontWeight: "800" },
  backBtn: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
  userCard: { borderWidth: 1, borderRadius: 14, padding: 12 },
  userPhoto: { width: "100%", height: 260, borderRadius: 12 },
  dotRow: { flexDirection: "row", alignSelf: "center", gap: 7, marginVertical: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  userName: { fontSize: 24, fontWeight: "800" },
  swipeRow: { flexDirection: "row", gap: 10, marginTop: 14 },
  swipeBtn: { flex: 1, borderWidth: 1, borderRadius: 12, alignItems: "center", paddingVertical: 12 },
  statusText: { marginTop: 10, fontWeight: "700" }
});
