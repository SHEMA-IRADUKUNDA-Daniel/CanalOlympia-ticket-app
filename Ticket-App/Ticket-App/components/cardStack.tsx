import { ReactNode } from "react";
import { View } from "react-native";

// The design shows the selected card with two coloured cards peeking out
// above it, like a small wallet stack.
const CardStack = ({ children }: { children: ReactNode }) => (
  <View className="mt-6">
    <View
      className="absolute left-0 right-0 h-16 rounded-[20px] bg-[#BC002E]"
      style={{ top: -4 }}
    />
    <View
      className="absolute left-0 right-0 h-16 rounded-[20px] bg-[#F7A21B]"
      style={{ top: 8 }}
    />
    <View style={{ marginTop: 18 }}>{children}</View>
  </View>
);

export default CardStack;
