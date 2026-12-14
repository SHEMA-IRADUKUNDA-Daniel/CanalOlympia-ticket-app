import { TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SeatProps } from "@/interface";

const Seat = ({ seats, onSeatPress, selectedSeats }: SeatProps) => {
  return (
    <View className="flex-row flex-wrap justify-center gap-1 mt-10 px-3">
      {seats.map((seat) => {
        const isSelected = selectedSeats.some((s) => s.id === seat.id);

        let color = "white";
        if (!seat.isAvailable) color = "#767577";
        else if (isSelected) color = "#BC002E";

        return (
          <TouchableOpacity
            key={seat.id}
            disabled={!seat.isAvailable}
            onPress={() => onSeatPress(seat)}
            accessibilityLabel={`Seat ${seat.number}${
              seat.isAvailable ? "" : ", taken"
            }`}
          >
            <MaterialCommunityIcons name="sofa" size={20} color={color} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
export default Seat;
