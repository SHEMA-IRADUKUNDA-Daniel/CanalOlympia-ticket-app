import {
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  TextInput,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import { NavigationBar } from "@/components/navBar";
import { BlurView } from "expo-blur";
import { useRouter } from "expo-router";
import { useState, useRef, useEffect } from "react";
import { movies, movieTitle, useAppStore, useMovieStore } from "@/store";

const { height } = Dimensions.get("window");

const Index = () => {
  const router = useRouter();
  const startBooking = useAppStore((state) => state.startBooking);
  const featuredMovie = useMovieStore((state) => state.featuredMovie);
  const setFeaturedMovie = useMovieStore((state) => state.setFeaturedMovie);

  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");
  const searchAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const results = query.trim()
    ? movies.filter((m) =>
        movieTitle(m).toLowerCase().includes(query.trim().toLowerCase()),
      )
    : [];

  const handleSearchPress = () => {
    if (showSearch) {
      setQuery("");
      Animated.timing(searchAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: false,
      }).start(() => setShowSearch(false));
    } else {
      setShowSearch(true);
      Animated.timing(searchAnim, {
        toValue: 1,
        duration: 250,
        useNativeDriver: false,
      }).start();
    }
  };

  // Rotate the featured movie, but hold still while the user is searching.
  useEffect(() => {
    if (showSearch) return;
    const interval = setInterval(() => {
      useMovieStore.getState().nextMovie();
    }, 6000);
    return () => clearInterval(interval);
  }, [showSearch]);

  // Fade the poster in whenever the featured movie changes.
  useEffect(() => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }, [featuredMovie, fadeAnim]);

  const handleBuyTicket = () => {
    startBooking(featuredMovie.id);
    router.push("/seats");
  };

  const isUpcoming = featuredMovie.status === "upcoming";

  return (
    <View className="flex-1">
      <StatusBar barStyle="light-content" />

      <Animated.Image
        source={featuredMovie.image}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: height,
          opacity: fadeAnim,
        }}
        resizeMode="cover"
      />

      <LinearGradient
        colors={[
          "transparent",
          "rgba(217, 217, 217, 0.3)",
          "rgba(0, 0, 0, 0.63)",
          "rgba(13, 31, 66, 1)",
        ]}
        locations={[0, 0.25, 0.6, 1]}
        className="absolute top-0 left-0 right-0 bottom-0"
      />
      <View className="flex-row px-3 pt-20 justify-between items-center z-10">
        <TouchableOpacity onPress={() => router.push("/notification")}>
          <View className="rounded-full overflow-hidden shadow-lg">
            <LinearGradient
              colors={["#0D1F42", "#BC002E"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="p-3 items-center justify-center"
            >
              <BlurView
                intensity={40}
                tint="light"
                className="absolute inset-0"
              />

              <MaterialCommunityIcons
                name="bell-outline"
                size={24}
                color="white"
              />
            </LinearGradient>
          </View>
        </TouchableOpacity>
        <View>
          <Animated.View
            style={{
              width: searchAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 300],
              }),
              borderRadius: searchAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [25, 30],
              }),
              overflow: "hidden",
            }}
          >
            {showSearch ? (
              <LinearGradient
                colors={["#0D1F42", "#BC002E"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="p-3 flex-row  items-center justify-center"
              >
                <BlurView
                  intensity={40}
                  tint="light"
                  className="absolute inset-0"
                />
                <Feather name="search" size={24} color="white" />
                <TextInput
                  autoFocus
                  value={query}
                  onChangeText={setQuery}
                  placeholder="Search your favorite movie..."
                  placeholderTextColor="white"
                  className="flex-1 px-3 text-white font-roboto-bold text-base"
                />
                <TouchableOpacity onPress={handleSearchPress}>
                  <Feather name="x" size={24} color="white" />
                </TouchableOpacity>
              </LinearGradient>
            ) : (
              <TouchableOpacity onPress={handleSearchPress}>
                <LinearGradient
                  colors={["#0D1F42", "#BC002E"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className=" p-3 rounded-full self-center shadow-lg"
                >
                  <Feather name="search" size={24} color="white" />
                </LinearGradient>
              </TouchableOpacity>
            )}
          </Animated.View>

          {showSearch && query.trim() !== "" && (
            <View className="absolute top-14 right-0 w-[300px] bg-primary rounded-2xl p-2 border border-white/20">
              {results.length ? (
                results.map((movie) => (
                  <TouchableOpacity
                    key={movie.id}
                    className="px-3 py-3"
                    onPress={() => {
                      setFeaturedMovie(movie.id);
                      handleSearchPress();
                    }}
                  >
                    <Text className="text-white font-poppins-semibold text-sm">
                      {movieTitle(movie)}
                    </Text>
                    <Text className="text-white/60 font-roboto text-xs">
                      {movie.status === "upcoming"
                        ? "Coming soon"
                        : "Showing now"}{" "}
                      · {movie.duration}
                    </Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text className="text-white/70 font-roboto text-sm px-3 py-3">
                  No movie matches “{query.trim()}”.
                </Text>
              )}
            </View>
          )}
        </View>
      </View>
      <View className="flex-1 justify-end px-3 ">
        <View className="flex-row items-center justify-between mb-3">
          <View className="flex-1 pr-3">
            <Text className="text-white  text-2xl font-poppins-bold ">
              {featuredMovie.title}
            </Text>
            {featuredMovie.subtitle && (
              <Text className="text-white font-poppins-bold text-2xl">
                {featuredMovie.subtitle}
              </Text>
            )}
          </View>
          {isUpcoming ? (
            <View className="px-4 py-3 rounded-full bg-primary border border-white/30">
              <Text className="text-white text-base font-poppins-bold">
                Coming soon
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              onPress={handleBuyTicket}
              activeOpacity={0.8}
              style={{
                shadowColor: "#BC002D",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.9,
                shadowRadius: 4,
                elevation: 8,
              }}
            >
              <LinearGradient
                colors={["#BC002D", "#0D1F42"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="px-4 py-3 rounded-full self-center shadow-lg"
              >
                <View className="flex-row items-center gap-2">
                  <Text className="text-white text-base font-poppins-bold">
                    Buy Ticket
                  </Text>
                  <Feather name="chevron-right" size={24} color="white" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
        </View>

        <Text className="text-white/90 font-roboto text-sm mb-3 w-3/4">
          {featuredMovie.description}
        </Text>

        <View className="flex-row flex-wrap gap-2 mb-10">
          {featuredMovie.genres.map((genre) => (
            <View
              key={genre}
              className="bg-primary px-2 py-1.5 rounded-full border border-white/30"
            >
              <Text className="text-white text-xs font-medium">{genre}</Text>
            </View>
          ))}
        </View>
      </View>
      <NavigationBar />
    </View>
  );
};

export default Index;
