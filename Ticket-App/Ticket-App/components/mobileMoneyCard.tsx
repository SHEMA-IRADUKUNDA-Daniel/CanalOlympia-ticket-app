import { LinearGradient } from "expo-linear-gradient";
import { View, Text, TextInput } from "react-native";
import { MobileMoneyProp } from "@/interface";

// Mobile money card from the "MoMo payment" design: navy card, centred
// prompt and the number after a fixed +250 prefix.
const MobileMoneyCard = ({
  providerName,
  colors,
  phone,
  onChange,
}: MobileMoneyProp) => {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="py-6 px-5 w-full rounded-[20px] items-center"
      style={{ minHeight: 160 }}
    >
      <Text className="text-white font-roboto text-base">
        Enter your mobile money number
      </Text>
      <View className="flex-row items-center mt-7 gap-4">
        <Text className="text-white font-roboto text-base">+250</Text>
        <TextInput
          className="text-white font-roboto text-base bg-white/10 rounded-lg px-3 py-2 w-40"
          placeholder="78X XXX XXX"
          placeholderTextColor="rgba(255,255,255,0.45)"
          keyboardType="phone-pad"
          accessibilityLabel={`${providerName} number`}
          value={phone}
          onChangeText={(t) => onChange(t.replace(/\D/g, "").slice(0, 9))}
        />
      </View>
      <Text className="font-roboto text-xs text-white/60 mt-4">
        {providerName}: approve the payment on your phone.
      </Text>
    </LinearGradient>
  );
};

export default MobileMoneyCard;
