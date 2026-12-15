import { Text, TouchableOpacity, View } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SeatProps, seatType } from "@/interface";

const Seat = ({ seats, onSeatPress, selectedSeats }: SeatProps) => {
  // Group seats by their row letter (A1..A10, B1..B10, ...).
  const rows = seats.reduce<Record<string, seatType[]>>((acc, seat) => {
    const row = seat.number.replace(/\d+/g, "");
    (acc[row] ??= []).push(seat);
    return acc;
  }, {});

  return (
    <View className="mt-2 px-3 items-center gap-1">
      {Object.entries(rows).map(([row, rowSeats]) => (
        <View key={row} className="flex-row items-center gap-1">
          <Text className="text-white/50 font-roboto-bold text-xs w-4">
            {row}
          </Text>
          {rowSeats.map((seat) => {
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
                // Three blocks (2 | 6 | 2) with two aisles, as in the design.
                className={
                  [2, 8].includes(rowSeats.indexOf(seat)) ? "ml-4" : ""
                }
              >
                <MaterialCommunityIcons name="sofa" size={22} color={color} />
              </TouchableOpacity>
            );
          })}
        </View>
      ))}
    </View>
  );
};
export default Seat;
