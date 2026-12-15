import { View, TouchableOpacity } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

import { useRouter, usePathname } from "expo-router";

export const NavigationBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const isActive = (route: string) => pathname === route;

  const activeBg = "bg-secondary";
  const inactiveBg = "bg-white";

  const activeColor = "white";
  const inactiveColor = "#BC002D";

  return (
    <View className="flex-row justify-between items-center px-10 pb-10 pt-3">
      <TouchableOpacity
        disabled={isActive("/")}
        accessibilityRole="button"
        accessibilityLabel="Home"
        accessibilityState={{ selected: isActive("/") }}
        className={`${
          isActive("/") ? activeBg : inactiveBg
        } w-11 h-11 items-center justify-center rounded-full`}
        onPress={() => router.push("/")}
      >
        <MaterialCommunityIcons
          name="movie-open-play"
          size={22}
          color={isActive("/") ? activeColor : inactiveColor}
        />
      </TouchableOpacity>
      <TouchableOpacity
        disabled={isActive("/explore")}
        accessibilityRole="button"
        accessibilityLabel="Explore"
        accessibilityState={{ selected: isActive("/explore") }}
        className={`${
          isActive("/explore") ? activeBg : inactiveBg
        } w-11 h-11 items-center justify-center rounded-full`}
        onPress={() => router.push("/explore")}
      >
        <MaterialCommunityIcons
          name="rhombus-split"
          size={24}
          color={isActive("/explore") ? activeColor : inactiveColor}
        />
      </TouchableOpacity>

      <TouchableOpacity
        disabled={isActive("/tickets")}
        accessibilityRole="button"
        accessibilityLabel="My tickets"
        accessibilityState={{ selected: isActive("/tickets") }}
        className={`${
          isActive("/tickets") ? activeBg : inactiveBg
        } w-11 h-11 items-center justify-center rounded-full`}
        onPress={() => router.push("/tickets")}
      >
        <MaterialCommunityIcons
          name="ticket-confirmation-outline"
          size={24}
          color={isActive("/tickets") ? activeColor : inactiveColor}
        />
      </TouchableOpacity>
      <TouchableOpacity
        disabled={isActive("/profile")}
        accessibilityRole="button"
        accessibilityLabel="Profile"
        accessibilityState={{ selected: isActive("/profile") }}
        className={`${
          isActive("/profile") ? activeBg : inactiveBg
        } w-11 h-11 items-center justify-center rounded-full`}
        onPress={() => router.push("/profile")}
      >
        <MaterialCommunityIcons
          name="account-circle-outline"
          size={26}
          color={isActive("/profile") ? activeColor : inactiveColor}
        />
      </TouchableOpacity>
    </View>
  );
};
