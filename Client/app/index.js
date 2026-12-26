import { Redirect } from "expo-router";
import { View, Text } from "react-native";

export default function HomeScreen() {
  return (
    <View className=" w-full h-full justify-center items-center bg-light_background">
      <Text className="text-xl font-semibold text-accent">Spendy AI</Text>
      <Redirect href="/signup" />
    </View>
  );
}
