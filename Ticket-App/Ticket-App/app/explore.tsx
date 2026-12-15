import {
  View,
  StatusBar,
  Text,
  TouchableOpacity,
  Linking,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NavigationBar } from "@/components/navBar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Days from "@/components/dayComp";
import { useMemo, useState } from "react";
import EmptyState from "@/components/empytStateTicket";
import MovieCarousel from "@/components/movieCarousel";
import { movies, movieTitle, useAppStore } from "@/store";
import { useRouter } from "expo-router";
import { CINEMA_NAME, formatLongDate, upcomingDays } from "@/utils";

const TABS = ["Showing now", "Upcoming"];
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=CanalOlympia+Rebero+Kigali";

const Explore = () => {
  const router = useRouter();
  const startBooking = useAppStore((state) => state.startBooking);
  const favorites = useAppStore((state) => state.favorites);
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  const days = upcomingDays(5);
  const [activeTab, setActiveTab] = useState("Showing now");
  const [selectedDate, setSelectedDate] = useState(days[0].iso);
  const [current, setCurrent] = useState(0);

  const isShowingTab = activeTab === "Showing now";
  const list = useMemo(
    () =>
      movies.filter((m) =>
        isShowingTab ? m.status === "showing" : m.status === "upcoming",
      ),
    [isShowingTab],
  );
  const currentMovie = list[Math.min(current, list.length - 1)];

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={["rgba(217,217,217,0)", "rgba(0,0,0,0.25)", "#0D1F42"]}
        locations={[0.3, 0.625, 1]}
        className="absolute top-0 left-0 right-0 bottom-0"
      />

      <View className="flex-row px-6 pt-16 justify-between items-center">
        <TouchableOpacity
          onPress={() => Linking.openURL(MAPS_URL)}
          accessibilityRole="button"
          accessibilityLabel={`Open ${CINEMA_NAME} in maps`}
          className="bg-white w-[53px] h-[56px] rounded-[15px] items-center justify-center"
        >
          <MaterialCommunityIcons name="map-marker" size={28} color="#BC002E" />
        </TouchableOpacity>
        <View className="bg-primary h-[56px] px-6 rounded-[20px] justify-center">
          <View className="flex-row items-center justify-center gap-1">
            <Text className="text-white/50 font-roboto text-xs">
              Cinema location
            </Text>
            <MaterialCommunityIcons
              name="chevron-down"
              size={16}
              color="rgba(255,255,255,0.5)"
            />
          </View>
          <Text className="text-white font-roboto text-xs text-center mt-0.5">
            {CINEMA_NAME}
          </Text>
        </View>
      </View>

      <View className="flex-row justify-center gap-[10px] mt-8 px-6">
        {days.map((item) => (
          <Days
            key={item.iso}
            day={item.day === "Today" ? "Today" : item.day.slice(0, 2)}
            date={item.date}
            selected={isShowingTab && item.iso === selectedDate}
            onPress={() => {
              setSelectedDate(item.iso);
              if (!isShowingTab) setActiveTab("Showing now");
            }}
          />
        ))}
      </View>

      <View className="flex-row px-6 mt-5">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              onPress={() => {
                setActiveTab(tab);
                setCurrent(0);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              className="flex-1 items-center pt-2"
              activeOpacity={0.8}
            >
              <Text
                className={`font-poppins text-xs ${
                  isActive ? "text-white" : "text-white/60"
                }`}
              >
                {tab}
              </Text>
              <View
                className="mt-3 h-px w-[136px] rounded-full"
                style={{
                  backgroundColor: isActive
                    ? "rgba(255,255,255,0.6)"
                    : "transparent",
                  shadowColor: "#D9D9D9",
                  shadowOpacity: isActive ? 0.9 : 0,
                  shadowRadius: 8,
                  shadowOffset: { width: 0, height: 0 },
                }}
              />
            </TouchableOpacity>
          );
        })}
      </View>

      <View className="flex-1 justify-center">
        {currentMovie ? (
          <>
            <View className="items-center mb-4">
              <Text className="text-white font-poppins-bold text-xs">
                {movieTitle(currentMovie)}
              </Text>
              <Text className="text-white/50 font-roboto text-xs mt-1">
                {currentMovie.status === "upcoming"
                  ? `Expected ${formatLongDate(currentMovie.releaseDate).replace(/^\w+ /, "")}`
                  : "In cinemas now"}
                {"  ·  "}
                {currentMovie.duration}
              </Text>
            </View>
            <MovieCarousel
              movies={list}
              favorites={favorites}
              onIndexChange={setCurrent}
              onToggleFavorite={(movie) => toggleFavorite(movie.id)}
              onPressMovie={
                isShowingTab
                  ? (movie) => {
                      startBooking(movie.id, selectedDate);
                      router.push("/seats");
                    }
                  : undefined
              }
            />
            <Text className="text-white/40 font-roboto text-xs text-center mt-1">
              {isShowingTab
                ? "Swipe to browse · tap the poster to book"
                : "Swipe to browse · booking opens on release"}
            </Text>
          </>
        ) : (
          <EmptyState
            text={
              isShowingTab
                ? "No movies are showing right now."
                : "No upcoming movies announced yet."
            }
          />
        )}
      </View>

      <NavigationBar />
    </View>
  );
};

export default Explore;
