import { ButtonProps } from "@/interface";
import { formatRwf } from "@/utils";
import { LinearGradient } from "expo-linear-gradient";
import { Text, TouchableOpacity } from "react-native";

const Button = ({ name, amount, onPress, className, disabled }: ButtonProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.85}
      className={`mt-5 ${className ?? ""}`}
      style={{ opacity: disabled ? 0.5 : 1 }}
    >
      <LinearGradient
        colors={["#BC002E", "#0D1F42"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className={`flex-row p-5 rounded-2xl w-full self-center ${
          amount !== undefined ? "justify-between" : "justify-center"
        }`}
      >
        <Text className="text-white font-poppins-bold text-base">{name}</Text>
        {amount !== undefined && (
          <Text className="text-white font-poppins-bold text-base">
            Total:{" "}
            {typeof amount === "number" ? formatRwf(amount) : `${amount} Rwf`}
          </Text>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};
export default Button;
