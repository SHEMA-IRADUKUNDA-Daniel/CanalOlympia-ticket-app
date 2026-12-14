import { LinearGradient } from "expo-linear-gradient";
import { View, Text, TextInput } from "react-native";
import { MobileMoneyProp } from "@/interface";

const MobileMoneyCard = ({
  providerName,
  logo,
  colors,
  phone,
  onChange,
}: MobileMoneyProp) => {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="py-4 px-5 mt-5 w-full rounded-3xl shadow-lg"
    >
      <View className="flex-row items-center justify-between">
        <Text className="text-white font-roboto-bold text-sm">
          {providerName}
        </Text>
        {logo}
      </View>
      <Text className="font-roboto-medium text-xs text-white mt-3 mb-1">
        Phone number
      </Text>
      <TextInput
        className="text-white font-roboto-bold text-base bg-white/15 rounded-lg px-2 py-2"
        placeholder="07X XXX XXXX"
        placeholderTextColor="rgba(255,255,255,0.5)"
        keyboardType="phone-pad"
        accessibilityLabel={`${providerName} phone number`}
        value={phone}
        onChangeText={(t) => onChange(t.replace(/[^\d]/g, "").slice(0, 10))}
      />
      <Text className="font-roboto text-xs text-white/70 mt-2">
        You will get a prompt on this phone to approve the payment.
      </Text>
    </LinearGradient>
  );
};

export default MobileMoneyCard;
