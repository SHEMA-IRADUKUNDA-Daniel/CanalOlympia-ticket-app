import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  ScrollView,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Seat from "@/components/seat";
import Sofa from "@/components/sofa";
import BackButton from "@/components/backButton";
import LinearBackground from "@/components/linearBackground";
import { useMemo, useRef } from "react";
import Button from "@/components/button";
import { Redirect, useRouter } from "expo-router";
import Screen from "@/components/screen";
import { getMovie, movieTitle, useAppStore } from "@/store";
import {
  SEAT_PRICE,
  SHOWTIMES,
  buildSeatMap,
  formatShortDate,
  formatTime,
  isPast,
  upcomingDays,
} from "@/utils";

const Seats = () => {
  const route = useRouter();
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const rotation = useRef(0);

  const booking = useAppStore((state) => state.booking);
  const tickets = useAppStore((state) => state.tickets);
  const toggleSeat = useAppStore((state) => state.toggleSeat);
  const clearSeats = useAppStore((state) => state.clearSeats);
  const setShowtime = useAppStore((state) => state.setShowtime);

  const days = upcomingDays(6);
  const movie = booking ? getMovie(booking.movieId) : undefined;

  const seats = useMemo(() => {
    if (!booking) return [];
    const alreadyBooked = tickets
      .filter(
        (t) =>
          t.movieId === booking.movieId &&
          t.date === booking.date &&
          t.time === booking.time,
      )
      .flatMap((t) => t.seats);
    return buildSeatMap(
      `${booking.movieId}-${booking.date}-${booking.time}`,
      alreadyBooked,
    );
  }, [booking, tickets]);

  // Opened without choosing a movie first (e.g. after a reload): start over.
  if (!booking || !movie) return <Redirect href="/" />;

  const selectedSeats = booking.seats;
  const totalAmount = SEAT_PRICE * selectedSeats.length;

  const handleReset = () => {
    if (selectedSeats.length === 0) return;
    rotation.current += 1;
    Animated.timing(rotateAnim, {
      toValue: rotation.current,
      duration: 600,
      useNativeDriver: true,
    }).start();
    clearSeats();
  };

  return (
    <View className="flex-1 bg-black">
      <LinearBackground />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row px-4 pt-20 justify-between items-center">
          <BackButton
            onPress={() =>
              route.canGoBack() ? route.back() : route.replace("/")
            }
          />
          <View className="flex-1 items-center px-3">
            <Text
              numberOfLines={1}
              className="text-white font-poppins-bold text-base"
            >
              {movieTitle(movie)}
            </Text>
            <Text className="text-white/60 font-roboto text-xs">
              {movie.duration}
            </Text>
          </View>
          <TouchableOpacity
            onPress={handleReset}
            accessibilityLabel="Clear selected seats"
          >
            <Animated.View
              style={{
                transform: [
                  {
                    rotate: rotateAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ["0deg", "180deg"],
                    }),
                  },
                ],
              }}
            >
              <Feather name="refresh-cw" size={26} color="white" />
            </Animated.View>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="mt-6"
          contentContainerStyle={{ paddingHorizontal: 12, gap: 8 }}
        >
          {days.map((d) => {
            const active = d.iso === booking.date;
            return (
              <TouchableOpacity
                key={d.iso}
                onPress={() => {
                  const firstOpen =
                    SHOWTIMES.find((t) => !isPast(d.iso, t)) ?? booking.time;
                  setShowtime(
                    d.iso,
                    isPast(d.iso, booking.time) ? firstOpen : booking.time,
                  );
                }}
                className={`items-center px-4 py-2 rounded-2xl ${
                  active ? "bg-secondary" : "bg-primary"
                }`}
              >
                <Text
                  className={`font-roboto-bold text-xs ${
                    active ? "text-white/80" : "text-[#767577]"
                  }`}
                >
                  {d.day}
                </Text>
                <Text className="text-white font-poppins-bold">{d.date}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View className="flex-row justify-center mt-3 gap-2 px-3">
          {SHOWTIMES.map((time) => {
            const active = time === booking.time;
            const past = isPast(booking.date, time);
            return (
              <TouchableOpacity
                key={time}
                disabled={past}
                onPress={() => setShowtime(booking.date, time)}
                className={`px-4 py-2 rounded-full border ${
                  active
                    ? "bg-secondary border-secondary"
                    : "bg-primary border-white/20"
                }`}
                style={{ opacity: past ? 0.35 : 1 }}
              >
                <Text className="text-white font-roboto-bold text-xs">
                  {formatTime(time)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text className="text-white text-center mt-8 font-poppins-bold text-sm">
          Screen
        </Text>
        <View className="mt-5 h-1 w-[80%] self-center bg-secondary rounded-full shadow-lg  " />
        <Screen />
        <View style={{ marginTop: -60 }}>
          <Seat
            seats={seats}
            onSeatPress={toggleSeat}
            selectedSeats={selectedSeats}
          />
        </View>

        <View className="mt-8 px-5 flex-row items-center justify-between ">
          <Sofa text={"Available"} color="white" />
          <Sofa text={"Not available"} color="#767577" />
          <Sofa text={"Selected"} color="#BC002E" />
        </View>
        <View className="flex-row  justify-between items-center  px-3 mt-8 gap-2">
          <View className="flex-col items-center bg-primary p-4 rounded-2xl">
            <Text className="text-[#767577] font-roboto-medium text-xs mb-2">
              {formatShortDate(booking.date)}
            </Text>
            <Text className="text-white font-roboto-bold text-sm">
              {formatTime(booking.time)}
            </Text>
          </View>
          <View className="bg-secondary flex-col items-center p-4 rounded-2xl">
            <Text className="text-white/80  font-roboto-medium text-xs mb-2">
              Category
            </Text>
            <Text className="text-white font-roboto-bold text-sm">
              Premiere
            </Text>
          </View>
          <View className="flex-1 flex-col items-center bg-primary p-4 rounded-2xl">
            <Text className="text-[#767577] font-roboto-medium text-xs mb-2">
              Selected seats
            </Text>
            <Text className="text-white font-roboto-bold text-sm text-center">
              {selectedSeats.length
                ? selectedSeats.map((s) => s.number).join(", ")
                : "None yet"}
            </Text>
          </View>
        </View>
        {selectedSeats.length > 0 && (
          <View className="px-3">
            <Button
              name="Pay"
              amount={totalAmount}
              onPress={() => route.push("/payments")}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default Seats;
