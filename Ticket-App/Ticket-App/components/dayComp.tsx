import { Text, TouchableOpacity } from "react-native";
import { datesType } from "@/interface";

// Date chip from the Explore design: navy tile, small grey day, big date.
// The selected day is lighter with a soft white glow.
const Dates = ({ date, day, selected, onPress }: datesType) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      className="items-center justify-center rounded-[15px] w-[52px] h-[56px]"
      style={{
        backgroundColor: selected ? "#243B66" : "#0D1F42",
        shadowColor: "#D9D9D9",
        shadowOpacity: selected ? 0.35 : 0,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 0 },
      }}
    >
      <Text className="font-roboto text-[11px] text-white/50 uppercase">
        {day}
      </Text>
      <Text className="font-roboto text-xl text-white mt-0.5">{date}</Text>
    </TouchableOpacity>
  );
};
export default Dates;
