import { LinearGradient } from "expo-linear-gradient";
import { View, Text, TextInput } from "react-native";
import { CardProp } from "@/interface";

const formatCardNumber = (text: string) =>
  text
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(.{4})(?=.)/g, "$1 ");

const formatExpiry = (text: string) => {
  const digits = text.replace(/\D/g, "").slice(0, 4);
  return digits.length > 2
    ? `${digits.slice(0, 2)}/${digits.slice(2)}`
    : digits;
};

const inputClass =
  "text-white font-roboto-bold text-base bg-white/15 rounded-lg px-2 py-1";

const Card = ({
  cardName,
  holderName,
  cardLogo,
  colors,
  value,
  onChange,
}: CardProp) => {
  return (
    <LinearGradient
      colors={colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="py-4 px-5 w-full flex-col justify-between rounded-[20px]"
      style={{ minHeight: 170 }}
    >
      <View className="flex-row items-center justify-between">
        <Text className="text-white font-roboto-bold text-sm uppercase">
          {holderName}
        </Text>
        {cardLogo}
      </View>
      <TextInput
        className={`${inputClass} mt-3`}
        placeholder="1234 5678 9012 3456"
        placeholderTextColor="rgba(255,255,255,0.5)"
        keyboardType="number-pad"
        accessibilityLabel="Card number"
        value={value.number}
        onChangeText={(t) =>
          onChange({ ...value, number: formatCardNumber(t) })
        }
      />
      <View className="flex-row justify-between items-end mt-3 gap-3">
        <View>
          <Text className="font-roboto-medium text-xs text-white mb-1">
            Exp Date
          </Text>
          <TextInput
            className={`${inputClass} w-20`}
            placeholder="MM/YY"
            placeholderTextColor="rgba(255,255,255,0.5)"
            keyboardType="number-pad"
            accessibilityLabel="Expiry date"
            value={value.expiry}
            onChangeText={(t) =>
              onChange({ ...value, expiry: formatExpiry(t) })
            }
          />
        </View>
        <View>
          <Text className="font-roboto-medium text-xs text-white mb-1">
            CVC Number
          </Text>
          <TextInput
            className={`${inputClass} w-16`}
            placeholder="123"
            placeholderTextColor="rgba(255,255,255,0.5)"
            keyboardType="number-pad"
            secureTextEntry
            accessibilityLabel="CVC"
            value={value.cvc}
            onChangeText={(t) =>
              onChange({ ...value, cvc: t.replace(/\D/g, "").slice(0, 3) })
            }
          />
        </View>
        <Text className="text-white font-roboto-bold text-sm">{cardName}</Text>
      </View>
    </LinearGradient>
  );
};

export default Card;
