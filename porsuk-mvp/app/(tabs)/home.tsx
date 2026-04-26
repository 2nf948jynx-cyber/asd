import { useMemo, useRef, useState } from "react";
import { Animated, Image, PanResponder, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { mockCandidates } from "@/data/mockCandidates";
import { SwipeDecision } from "@/types/models";
import { createMatchIfMutual, swipeUser } from "@/services/swipeService";
import { useAppTheme } from "@/theme/ThemeProvider";
import { useCurrentUserStore } from "@/state/userStore";
import { router, useLocalSearchParams } from "expo-router";
import { AppScreen } from "@/components/AppScreen";

export default function HomeScreen() {
  const { colors } = useAppTheme();
  const { canSwipe, consumeSwipe } = useCurrentUserStore();
  const params = useLocalSearchParams<{ spot?: string; spotLabel?: string }>();
  const swipe = useRef(new Animated.ValueXY()).current;
  const [index, setIndex] = useState(0);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [showMatch, setShowMatch] = useState(false);
  const [lastMatchName, setLastMatchName] = useState("");

  const candidates = useMemo(() => {
    if (!params.spot) {
      return mockCandidates;
    }
    return mockCandidates.filter((c) => c.hangoutSpot === params.spot);
  }, [params.spot]);
  const candidate = candidates[index];

  const onSwipe = (decision: SwipeDecision) => {
    if (!canSwipe()) {
      router.push("/(tabs)/premium");
      return;
    }
    if (!candidate) return;

    consumeSwipe();
    swipeUser(candidate.id, decision);
    if (decision === "like" && createMatchIfMutual(candidate)) {
      setLastMatchName(candidate.name);
      setShowMatch(true);
    }
    setIndex((prev) => prev + 1);
    setPhotoIndex(0);
  };

  const onPorsukIsigi = () => {
    if (!canSwipe()) {
      router.push("/(tabs)/premium");
      return;
    }
    if (!candidate) return;

    consumeSwipe();
    swipeUser(candidate.id, "like");
    const matched = createMatchIfMutual(candidate);
    if (matched) {
      setLastMatchName(candidate.name);
      setShowMatch(true);
    }
    setIndex((prev) => prev + 1);
    setPhotoIndex(0);
  };

  const forceSwipe = (direction: "left" | "right") => {
    Animated.timing(swipe, {
      toValue: { x: direction === "right" ? 460 : -460, y: 0 },
      duration: 180,
      useNativeDriver: true
    }).start(() => {
      swipe.setValue({ x: 0, y: 0 });
      onSwipe(direction === "right" ? "like" : "pass");
    });
  };

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_evt, gesture) => Math.abs(gesture.dx) > 8,
      onPanResponderMove: Animated.event([null, { dx: swipe.x, dy: swipe.y }], {
        useNativeDriver: false
      }),
      onPanResponderRelease: (_evt, gesture) => {
        if (gesture.dx > 120) {
          forceSwipe("right");
          return;
        }
        if (gesture.dx < -120) {
          forceSwipe("left");
          return;
        }
        Animated.spring(swipe, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: true
        }).start();
      }
    })
  ).current;

  const rotate = swipe.x.interpolate({
    inputRange: [-240, 0, 240],
    outputRange: ["-10deg", "0deg", "10deg"]
  });
  const likeOpacity = swipe.x.interpolate({
    inputRange: [0, 90, 180],
    outputRange: [0, 0.55, 1],
    extrapolate: "clamp"
  });
  const nopeOpacity = swipe.x.interpolate({
    inputRange: [-180, -90, 0],
    outputRange: [1, 0.55, 0],
    extrapolate: "clamp"
  });
  const likeBgOpacity = swipe.x.interpolate({
    inputRange: [0, 110, 220],
    outputRange: [0, 0.35, 0.65],
    extrapolate: "clamp"
  });
  const nopeBgOpacity = swipe.x.interpolate({
    inputRange: [-220, -110, 0],
    outputRange: [0.65, 0.35, 0],
    extrapolate: "clamp"
  });

  return (
    <AppScreen>
      <View style={styles.root}>
        <Animated.View style={[styles.bgTint, styles.bgTintLike, { opacity: likeBgOpacity }]} />
        <Animated.View style={[styles.bgTint, styles.bgTintNope, { opacity: nopeBgOpacity }]} />
        <Animated.View style={[styles.bgReaction, styles.bgLike, { opacity: likeBgOpacity }]}>
          <Text style={styles.bgReactionIcon}>💚</Text>
        </Animated.View>
        <Animated.View style={[styles.bgReaction, styles.bgNope, { opacity: nopeBgOpacity }]}>
          <Text style={styles.bgReactionIcon}>❌</Text>
        </Animated.View>
        <View style={styles.headerCenter}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>Porsuk</Text>
          {params.spotLabel ? <Text style={{ color: colors.textSecondary, marginTop: 2 }}>{params.spotLabel}</Text> : null}
        </View>

        {candidate ? (
          <Animated.View
            {...panResponder.panHandlers}
            style={[
              styles.card,
              { backgroundColor: "rgba(17,24,39,0.72)", borderColor: colors.border },
              { transform: [...swipe.getTranslateTransform(), { rotate }] }
            ]}
          >
            <View style={styles.imageWrap}>
              <Image source={{ uri: candidate.photos[photoIndex] }} style={styles.heroImage} />
              <LinearGradient pointerEvents="none" colors={["transparent", "rgba(15,23,42,0.95)"]} style={styles.overlay} />
              <Animated.View style={[styles.likeTag, { opacity: likeOpacity }]}>
                <Text style={styles.likeTagText}>LIKE</Text>
              </Animated.View>
              <Animated.View style={[styles.nopeTag, { opacity: nopeOpacity }]}>
                <Text style={styles.nopeTagText}>NOPE</Text>
              </Animated.View>
            </View>
            <View style={styles.dotRow}>
              {candidate.photos.map((photo, i) => (
                <Pressable
                  key={`${photo}-${i}`}
                  style={[styles.dot, { backgroundColor: i === photoIndex ? colors.accent : colors.border }]}
                  onPress={() => setPhotoIndex(i)}
                />
              ))}
            </View>
            <Text style={[styles.name, { color: colors.textPrimary }]}>{candidate.name}, {candidate.age}</Text>
            <Text style={[styles.prettyBio, { color: colors.textSecondary }]}>{candidate.bio}</Text>
            <Text style={{ color: colors.accent, marginTop: 8, fontWeight: "700" }}>Durum: {candidate.status}</Text>
          </Animated.View>
        ) : (
          <View style={[styles.card, { backgroundColor: "rgba(17,24,39,0.72)", borderColor: colors.border }]}>
            <Text style={{ color: colors.textSecondary }}>
              {params.spotLabel ? `${params.spotLabel} bolgesinde daha fazla kullanici kalmadi.` : "Su an gosterilecek kisi kalmadi."}
            </Text>
            {params.spotLabel ? (
              <Pressable style={styles.backToDiscover} onPress={() => router.push("/(tabs)/discover")}>
                <Text style={styles.backToDiscoverText}>Kesfete don</Text>
              </Pressable>
            ) : null}
          </View>
        )}

        <View style={styles.superLikeWrap}>
          <Pressable style={styles.superLikeButton} onPress={onPorsukIsigi}>
            <Text style={styles.superLikeIcon}>✨</Text>
            <Text style={styles.superLikeText}>Porsuk Isigi</Text>
          </Pressable>
        </View>

        {showMatch && (
          <View style={[styles.matchModal, { backgroundColor: "rgba(2, 6, 23, 0.9)" }]}>
            <Text style={styles.matchTitle}>Match!</Text>
            <Text style={styles.matchText}>{lastMatchName} ile eslestin.</Text>
            <Pressable style={styles.matchBtn} onPress={() => setShowMatch(false)}>
              <Text style={styles.matchBtnText}>Sohbete gec</Text>
            </Pressable>
          </View>
        )}
      </View>
    </AppScreen>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: 12, paddingTop: 58, paddingBottom: 20 },
  bgTint: { position: "absolute", top: 0, bottom: 0, width: "58%" },
  bgTintLike: { right: 0, backgroundColor: "rgba(34,197,94,0.18)" },
  bgTintNope: { left: 0, backgroundColor: "rgba(239,68,68,0.18)" },
  bgReaction: {
    position: "absolute",
    top: 180,
    width: 220,
    height: 220,
    borderRadius: 110,
    alignItems: "center",
    justifyContent: "center"
  },
  bgLike: { right: 18, backgroundColor: "rgba(34,197,94,0.36)" },
  bgNope: { left: 18, backgroundColor: "rgba(239,68,68,0.36)" },
  bgReactionIcon: { fontSize: 70 },
  headerCenter: { alignItems: "center", justifyContent: "center", marginBottom: 10 },
  title: { fontSize: 28, fontWeight: "800" },
  card: { borderWidth: 1, borderRadius: 20, padding: 14, flex: 1 },
  imageWrap: { position: "relative" },
  heroImage: { width: "100%", height: "74%", borderRadius: 14 },
  overlay: { position: "absolute", left: 0, right: 0, bottom: 0, height: 120, borderRadius: 14 },
  likeTag: {
    position: "absolute",
    top: 20,
    right: 20,
    borderWidth: 2,
    borderColor: "#22C55E",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    transform: [{ rotate: "12deg" }],
    backgroundColor: "rgba(4,120,87,0.2)"
  },
  likeTagText: { color: "#22C55E", fontWeight: "900", fontSize: 24 },
  nopeTag: {
    position: "absolute",
    top: 20,
    left: 20,
    borderWidth: 2,
    borderColor: "#EF4444",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    transform: [{ rotate: "-12deg" }],
    backgroundColor: "rgba(153,27,27,0.2)"
  },
  nopeTagText: { color: "#EF4444", fontWeight: "900", fontSize: 24 },
  dotRow: { flexDirection: "row", alignSelf: "center", gap: 7, marginVertical: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  name: { fontSize: 24, fontWeight: "800" },
  prettyBio: { marginTop: 8, lineHeight: 22, fontSize: 15 },
  backToDiscover: {
    marginTop: 14,
    backgroundColor: "rgba(255,90,95,0.9)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignSelf: "flex-start"
  },
  backToDiscoverText: { color: "#111827", fontWeight: "800" },
  superLikeWrap: { position: "absolute", left: 0, right: 0, bottom: 28, alignItems: "center" },
  superLikeButton: {
    backgroundColor: "rgba(255, 140, 66, 0.95)",
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6
  },
  superLikeIcon: { fontSize: 16 },
  superLikeText: { color: "#111827", fontWeight: "800" },
  matchModal: { position: "absolute", left: 0, right: 0, top: 0, bottom: 0, alignItems: "center", justifyContent: "center", gap: 12 },
  matchTitle: { color: "#FFFFFF", fontSize: 40, fontWeight: "900" },
  matchText: { color: "#E2E8F0", fontSize: 16 },
  matchBtn: { backgroundColor: "#FF5A5F", borderRadius: 12, paddingHorizontal: 16, paddingVertical: 12 },
  matchBtnText: { color: "#111827", fontWeight: "800" }
});
