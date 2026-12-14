import { Text, TouchableOpacity } from "react-native";
import { datesType } from "@/interface";

const Dates = ({ date, day, selected, onPress }: datesType) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className={`flex-col justify-center items-center p-4 rounded-2xl mt-10 ${
        selected ? "bg-secondary" : "bg-primary"
      }`}
    >
      <Text
        className={`font-roboto-bold mb-2 ${
          selected ? "text-white/80" : "text-[#767577]"
        }`}
      >
        {day}
      </Text>
      <Text className="text-white font-poppins-bold">{date}</Text>
    </TouchableOpacity>
  );
};
export default Dates;
