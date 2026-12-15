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
  { id: "mtn", name: "MTN Mobile Money", icon: MTNIcon },
  { id: "airtel", name: "Airtel Mobile Money", icon: AirtelIcon },
];

// Light-grey method list from the "Choose payment" design.
const PayMethodsCard = ({ selected, onSelect }: paymentMethodsCardProp) => {
  return (
    <View className="bg-[#D9D9D9] rounded-[20px] mt-6 px-6 pt-4 pb-3">
      <Text className="font-poppins-bold text-sm text-black text-center mb-2">
        Select payment method
      </Text>

      {paymentMethods.map(({ id, name, icon: Icon }) => {
        const isSelected = selected === id;
        return (
          <TouchableOpacity
            key={id}
            onPress={() => onSelect(id)}
            accessibilityRole="radio"
            accessibilityState={{ checked: isSelected }}
            className="flex-row items-center py-2"
          >
            <View className="w-12 items-center">
              <Icon width={48} height={30} size={48} />
            </View>
            <View className="w-px h-10 bg-black mx-4" />
            <Text className="flex-1 font-roboto-bold text-[15px] text-black">
              {name}
            </Text>
            <View className="w-5 h-5 rounded-full border border-primary items-center justify-center">
              {isSelected && (
                <View className="w-3.5 h-3.5 bg-primary rounded-full" />
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default PayMethodsCard;
