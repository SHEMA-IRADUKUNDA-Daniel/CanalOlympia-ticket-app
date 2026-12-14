import {
  View,
  StatusBar,
  FlatList,
  Text,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { NavigationBar } from "@/components/navBar";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import Days from "@/components/dayComp";
import { useState } from "react";
import DashMovieCard from "@/components/dashMovieCard";
import EmptyState from "@/components/empytStateTicket";
import { movies, useAppStore } from "@/store";
import { useRouter } from "expo-router";
import { CINEMA_NAME, upcomingDays } from "@/utils";

const TABS = ["Showing now", "Upcoming"];

const Explore = () => {
  const router = useRouter();
  const startBooking = useAppStore((state) => state.startBooking);
  const days = upcomingDays(6);
  const [activeTab, setActiveTab] = useState("Showing now");
  const [selectedDate, setSelectedDate] = useState(days[0].iso);

  const isShowingTab = activeTab === "Showing now";
  const list = movies.filter((m) =>
    isShowingTab ? m.status === "showing" : m.status === "upcoming",
  );

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={[
          "transparent",
          "rgba(217, 217, 217, 0.1)",
          "rgba(0, 0, 0, 0.30)",
          "rgba(13, 31, 66, 1)",
        ]}
        locations={[0, 0.4, 0.7, 1]}
        className="absolute top-0 left-0 right-0 bottom-0"
      />

      <View className="flex-row px-3 pt-20 justify-between items-center ">
        <View className="bg-white p-3 rounded-2xl">
          <MaterialCommunityIcons name="map-marker" size={24} color="#BC002E" />
        </View>
        <View className="flex-col justify-center items-center bg-primary space-y-1 px-4 py-3 rounded-2xl ">
          <Text className="text-[#767577] font-roboto-bold text-sm">
            Cinema location
          </Text>
          <Text className="text-white font-poppins-bold text-sm">
            {CINEMA_NAME}
          </Text>
        </View>
      </View>
      {isShowingTab && (
        <View className="flex-row justify-between  px-4">
          {days.map((item) => (
            <Days
              key={item.iso}
              day={item.day}
              date={item.date}
              selected={item.iso === selectedDate}
              onPress={() => setSelectedDate(item.iso)}
            />
          ))}
        </View>
      )}
      <View className="flex-row justify-around px-4 mt-5 ">
        {TABS.map((tab) => {
          const isActive = activeTab === tab;

          return (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              className="py-3 flex-1 items-center"
              activeOpacity={0.8}
            >
              <Text
                className={`font-roboto-bold text-sm ${
                  isActive ? "text-white" : "text-white/60"
                }`}
              >
                {tab}
              </Text>

              {isActive && (
                <View className="mt-2 h-0.5 w-8 bg-gray-400 rounded-full" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
      <View className="flex-1 px-4">
        {list.length ? (
          <FlatList
            data={list}
            keyExtractor={(movie) => movie.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: 16 }}
            renderItem={({ item }) => (
              <DashMovieCard
                movie={item}
                onPress={
                  isShowingTab
                    ? () => {
                        startBooking(item.id, selectedDate);
                        router.push("/seats");
                      }
                    : undefined
                }
              />
            )}
          />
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
