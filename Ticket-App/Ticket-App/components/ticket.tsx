import { View, Text, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { TicketProps } from "@/interface";
import { formatLongDate, formatRwf, formatTime } from "@/utils";

const Ticket = ({ ticket, onDelete }: TicketProps) => {
  const [showDeleteMenu, setShowDeleteMenu] = useState(false);
  return (
    <LinearGradient
      colors={["#5E0016", "#BC002E"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="rounded-[20px] mb-4 pb-5"
    >
      <View className="flex-row p-5 justify-between">
        <View className="flex-1 pr-3">
          <Text className="text-white mb-2 font-poppins-bold text-xs">
            {ticket.movieTitle}
          </Text>
          <Text className="text-gray-300 font-roboto-medium text-xs">
            {formatLongDate(ticket.date)} {formatTime(ticket.time)}
          </Text>
        </View>
        {onDelete && (
          <TouchableOpacity
            onPress={() => setShowDeleteMenu(!showDeleteMenu)}
            accessibilityLabel="Ticket options"
          >
            <Feather name="more-vertical" size={24} color="white" />
          </TouchableOpacity>
        )}
      </View>
      {showDeleteMenu && onDelete && (
        <TouchableOpacity
          onPress={onDelete}
          className="absolute top-12 right-2 bg-primary p-4 rounded-full shadow-lg shadow-black z-10"
        >
          <Text className="text-white font-poppins-bold text-xs ">
            Delete ticket
          </Text>
        </TouchableOpacity>
      )}
      <View className="flex-row px-5 justify-between w-9/12">
        <View className="justify-start items-start">
          <Text className="text-gray-300 font-poppins-semibold text-xs">
            Tickets
          </Text>
          <Text className="text-white font-poppins-semibold text-xs">
            {ticket.seats.length}
          </Text>
        </View>
        <View className="flex-1 items-center px-2">
          <Text className="text-gray-300 font-poppins-semibold text-xs">
            Seat
          </Text>
          <Text className="text-white font-poppins-semibold text-xs text-center">
            {ticket.seats.join(", ")}
          </Text>
        </View>
        <View>
          <Text className="text-gray-300 font-poppins-semibold text-xs">
            Total
          </Text>
          <Text className="text-white font-poppins-semibold text-xs">
            {formatRwf(ticket.total)}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

export default Ticket;
