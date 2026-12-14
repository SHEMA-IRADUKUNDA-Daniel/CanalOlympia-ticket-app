import { View, Text, Image, TouchableOpacity } from "react-native";
import { dashboardMoviesType } from "@/interface";
import { movieTitle } from "@/store";
import { formatShortDate } from "@/utils";

const DashMovieCard = ({ movie, onPress }: dashboardMoviesType) => {
  const isUpcoming = movie.status === "upcoming";
  return (
    <TouchableOpacity
      disabled={!onPress}
      onPress={onPress}
      activeOpacity={0.85}
      className="flex-1 justify-center items-center mb-8"
    >
      <Text className="text-white font-poppins-bold text-base">
        {movieTitle(movie)}
      </Text>
      <Text className="text-gray-400 font-roboto text-sm mb-5">
        {isUpcoming
          ? `Expected ${formatShortDate(movie.releaseDate)}`
          : "Showing now"}{" "}
        · {movie.duration}
      </Text>
      <Image
        source={movie.image}
        style={{ width: "70%", height: 320, borderRadius: 20 }}
        resizeMode="cover"
      />
      {onPress && (
        <View className="mt-4 bg-secondary px-5 py-2 rounded-full">
          <Text className="text-white font-poppins-bold text-sm">
            Book seats
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
export default DashMovieCard;
