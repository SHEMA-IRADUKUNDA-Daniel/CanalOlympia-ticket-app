import {
  View,
  Switch,
  StatusBar,
  Text,
  TouchableOpacity,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import {
  Feather,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";

import { NavigationBar } from "@/components/navBar";
import { useRouter } from "expo-router";
import { useAppStore } from "@/store";

const Profile = () => {
  const [accountNotifications, setAccountNotifications] = useState(false);
  const [announcements, setAnnouncements] = useState(false);

  const router = useRouter();
  const user = useAppStore((state) => state.user);
  const logout = useAppStore((state) => state.logout);

  const [imageUri, setImageUri] = useState<string | null>(null);

  // Ask permission first

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Permission required to access your photos!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  return (
    <View className="flex-1 bg-black">
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={[
          "transparent",
          "rgba(217, 217, 217, 0.1)",
          "rgba(0, 0, 0, 0.30)",
          "rgba(13, 31, 66, 1)",
        ]}
        locations={[0, 0.4, 0.7, 1]}
        className="absolute top-0 left-0 right-0 bottom-0"
      />

      <Text className=" font-poppins-bold text-xl pt-20 mb-20  text-white text-center">
        Profile
      </Text>
      <View className=" flex-1 px-3">
        <View className="items-center justify-center self-center">
          {imageUri ? (
            <Image
              source={{ uri: imageUri }}
              className="w-24 h-24 rounded-full"
            />
          ) : (
            <View className="items-center justify-center bg-primary rounded-full w-24 h-24">
              <MaterialIcons name="account-circle" size={40} color="white" />
            </View>
          )}

          <TouchableOpacity
            onPress={pickImage}
            className="absolute bottom-0 right-0 bg-white rounded-full w-8 h-8 items-center justify-center"
          >
            <MaterialIcons name="camera-alt" size={18} color="#1e3a5f" />
          </TouchableOpacity>
        </View>
        <Text className="text-center text-white mt-3 text-lg font-poppins-semibold">
          {user?.name ?? "Guest"}
        </Text>
        {user && (
          <Text className="text-center text-white/60 font-roboto text-sm">
            {user.email}
          </Text>
        )}
        <View>
          <View className="mx-3 mt-7 space-y-5">
            <Text className="text-white font-poppins-semibold text-lg">
              Notifications
            </Text>

            <View className="flex-row justify-between items-center px-4">
              <MaterialCommunityIcons name="bell" size={24} color="#767577" />
              <Text className="text-white font-roboto-medium text-base flex-1 ml-6">
                Account notifications
              </Text>
              <Switch
                style={{ transform: [{ scale: 0.8 }] }}
                trackColor={{ false: "#767577", true: "#BC002E" }}
                thumbColor="#f4f3f4"
                ios_backgroundColor="#3e3e3e"
                onValueChange={setAccountNotifications}
                value={accountNotifications}
              />
            </View>

            <View className="flex-row justify-between items-center px-4">
              <MaterialCommunityIcons
                name="bullhorn"
                size={24}
                color="#767577"
              />
              <Text className="text-white font-roboto-medium text-base  flex-1 ml-6">
                Announcement
              </Text>
              <Switch
                style={{ transform: [{ scale: 0.8 }] }}
                trackColor={{ false: "#767577", true: "#BC002E" }}
                thumbColor="#f4f3f4"
                ios_backgroundColor="#3e3e3e"
                onValueChange={setAnnouncements}
                value={announcements}
              />
            </View>
          </View>
          <View className="mx-3 mt-7 space-y-5">
            <Text className="text-white font-poppins-semibold text-lg">
              Account
            </Text>
            <TouchableOpacity className="flex-row justify-between align-center items-center px-4">
              <MaterialIcons name="contact-support" size={24} color="#767577" />
              <Text className="text-white flex-1 font-roboto-medium text-base  ml-6 ">
                Contact us
              </Text>
              <Feather name="chevron-right" size={16} color="#767577" />
            </TouchableOpacity>
            <TouchableOpacity className="flex-row justify-between align-center items-center px-4">
              <MaterialIcons name="report" size={24} color="#767577" />
              <Text className="text-white  flex-1 font-roboto-medium text-base  ml-6  ">
                Report a problem
              </Text>
              <Feather name="chevron-right" size={16} color="#767577" />
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity
          className="flex-row justify-center  bg-primary   items-center  mt-10 rounded-full shadow-lg"
          onPress={() => {
            logout();
            router.replace("/login");
          }}
          style={{
            paddingVertical: 12,
            paddingHorizontal: 24,
            marginHorizontal: 40,
          }}
        >
          <MaterialIcons name="logout" size={24} color="#BC002E" />
          <Text className="text-white   font-roboto-medium  ml-8 text-base">
            {user ? "Logout" : "Log in"}
          </Text>
        </TouchableOpacity>
      </View>
      <View className="flex-1 justify-end ">
        <NavigationBar />
      </View>
    </View>
  );
};

export default Profile;
