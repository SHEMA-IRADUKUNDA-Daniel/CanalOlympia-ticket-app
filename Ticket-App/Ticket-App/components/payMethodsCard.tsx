import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import MastercardIcon from "./masteCardIcon";
import VisaIcon from "./VisaCardIcon";
import MTNIcon from "./mtnIcon";
import AirtelIcon from "./airtelIcon";
import { PaymentMethodId, paymentMethodsCardProp } from "@/interface";

export const paymentMethods: {
  id: PaymentMethodId;
  name: string;
  icon: React.ComponentType<{ width?: number; height?: number; size?: number }>;
}[] = [
  { id: "mastercard", name: "Master Card", icon: MastercardIcon },
  { id: "visa", name: "Visa Card", icon: VisaIcon },
  { id: "mtn", name: "MTN Money", icon: MTNIcon },
  { id: "airtel", name: "Airtel Money", icon: AirtelIcon },
];

const PayMethodsCard = ({ selected, onSelect }: paymentMethodsCardProp) => {
  return (
    <View className="justify-center items-center bg-white rounded-2xl  mt-5 p-5">
      <Text className="font-poppins-bold text-sm">Select payment method</Text>

      <View className="mt-3 w-full space-y-4">
        {paymentMethods.map(({ id, name, icon: Icon }) => (
          <TouchableOpacity
            key={id}
            onPress={() => onSelect(id)}
            accessibilityRole="radio"
            accessibilityState={{ checked: selected === id }}
            className="flex-row justify-between items-center bg-gray-100 p-2 rounded-xl"
          >
            <View className="flex-row items-center space-x-8">
              <Icon width={40} height={40} size={40} />
              <Text className="font-roboto-bold text-sm">{name}</Text>
            </View>

            <View
              className={`w-6 h-6 rounded-full border-2 flex justify-center items-center ${
                selected === id ? "border-primary" : "border-primary/50"
              }`}
            >
              {selected === id && (
                <View className="w-3 h-3 bg-primary rounded-full" />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default PayMethodsCard;
