import { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Image,
  Platform,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { Movie } from "@/interface";
import { movieTitle } from "@/store";

type Props = {
  movies: Movie[];
  favorites: string[];
  onIndexChange?: (index: number) => void;
  onPressMovie?: (movie: Movie) => void;
  onToggleFavorite?: (movie: Movie) => void;
};

const useNative = Platform.OS !== "web";

/**
 * Swipeable poster carousel from the Explore design: the current poster sits
 * in the middle, the previous and next ones peek in from the sides, tilted.
 */
const MovieCarousel = ({
  movies,
  favorites,
  onIndexChange,
  onPressMovie,
  onToggleFavorite,
}: Props) => {
  const { width: screenWidth } = useWindowDimensions();
  const width = Math.min(screenWidth, 430);

  // Design: 299 x 345 card on a 393-wide screen.
  const cardWidth = Math.min(width * 0.76, 300);
  const cardHeight = cardWidth * (345 / 299);
  const sideScale = 0.8;
  // Distance between card centres so side cards start just past the edges.
  const step = cardWidth / 2 + 10 + (cardWidth * sideScale) / 2;

  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const position = useRef(new Animated.Value(0)).current;

  const goTo = (next: number) => {
    const clamped = Math.max(0, Math.min(movies.length - 1, next));
    indexRef.current = clamped;
    setIndex(clamped);
    onIndexChange?.(clamped);
    Animated.spring(position, {
      toValue: clamped,
      useNativeDriver: useNative,
      friction: 9,
      tension: 60,
    }).start();
  };

  // Start over when the list changes (e.g. switching tabs).
  useEffect(() => {
    indexRef.current = 0;
    setIndex(0);
    position.setValue(0);
  }, [movies, position]);

  // Horizontal drag moves the carousel; vertical drags and taps pass through.
  const pan = useMemo(
    () =>
      Gesture.Pan()
        .runOnJS(true)
        .activeOffsetX([-10, 10])
        .failOffsetY([-15, 15])
        .onUpdate((e) => {
          position.setValue(indexRef.current - e.translationX / step);
        })
        .onEnd((e) => {
          const passed =
            Math.abs(e.translationX) > step * 0.25 ||
            Math.abs(e.velocityX) > 500;
          const dir = e.translationX < 0 ? 1 : -1;
          goTo(passed ? indexRef.current + dir : indexRef.current);
        }),
    // goTo only reads refs and stable setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [step, movies.length]
  );

  return (
    <GestureDetector gesture={pan}>
      <View
        style={{ height: cardHeight + 30, width: "100%", alignItems: "center" }}
      >
        {movies.map((movie, i) => {
          const rel = Animated.subtract(i, position);
          const isCurrent = i === index;
          const isFavorite = favorites.includes(movie.id);
          return (
            <Animated.View
              key={movie.id}
              style={{
                position: "absolute",
                top: 0,
                width: cardWidth,
                height: cardHeight,
                zIndex: 10 - Math.abs(i - index),
                opacity: rel.interpolate({
                  inputRange: [-2, -1.4, 1.4, 2],
                  outputRange: [0, 1, 1, 0],
                  extrapolate: "clamp",
                }),
                transform: [
                  {
                    translateX: rel.interpolate({
                      inputRange: [-1, 0, 1],
                      outputRange: [-step, 0, step],
                    }),
                  },
                  {
                    translateY: rel.interpolate({
                      inputRange: [-1, 0, 1],
                      outputRange: [cardHeight * 0.08, 0, cardHeight * 0.08],
                      extrapolate: "clamp",
                    }),
                  },
                  {
                    rotate: rel.interpolate({
                      inputRange: [-1, 0, 1],
                      outputRange: ["8.5deg", "0deg", "-8.5deg"],
                      extrapolate: "clamp",
                    }),
                  },
                  {
                    scale: rel.interpolate({
                      inputRange: [-1, 0, 1],
                      outputRange: [sideScale, 1, sideScale],
                      extrapolate: "clamp",
                    }),
                  },
                ],
              }}
            >
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => (isCurrent ? onPressMovie?.(movie) : goTo(i))}
                accessibilityRole="button"
                accessibilityLabel={movieTitle(movie)}
                accessibilityHint={
                  isCurrent ? "Opens seat selection" : "Shows this movie"
                }
                style={{ flex: 1, borderRadius: 20, overflow: "hidden" }}
              >
                {/* Not a drag target itself, so web doesn't start an image drag. */}
                <View pointerEvents="none" style={{ flex: 1 }}>
                  <Image
                    source={movie.poster}
                    resizeMode="cover"
                    style={{ width: "100%", height: "100%" }}
                  />
                </View>
              </TouchableOpacity>

              {isCurrent && (
                <TouchableOpacity
                  onPress={() => onToggleFavorite?.(movie)}
                  accessibilityRole="button"
                  accessibilityLabel={
                    isFavorite ? "Remove from favourites" : "Add to favourites"
                  }
                  accessibilityState={{ selected: isFavorite }}
                  className="absolute top-3 right-3 w-11 h-11 rounded-full items-center justify-center"
                  style={{ backgroundColor: "rgba(120, 0, 30, 0.55)" }}
                >
                  <MaterialCommunityIcons
                    name={isFavorite ? "heart" : "heart-outline"}
                    size={24}
                    color="white"
                  />
                </TouchableOpacity>
              )}
            </Animated.View>
          );
        })}
      </View>
    </GestureDetector>
  );
};

export default MovieCarousel;
