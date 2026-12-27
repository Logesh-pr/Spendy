import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  useWindowDimensions,
  Dimensions,
  Platform,
} from "react-native";
import React from "react";
import { Slot, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

const _layout = () => {
  const { width, height } = useWindowDimensions();
  const screen = Dimensions.get("screen");

  const isLandscape = screen.width > screen.height;
  const showSplitLayout = width >= 768 && isLandscape;
  return (
    <View className="bg-light_background flex-1 flex-row">
      {showSplitLayout && (
        <View className="flex-1 bg-slate-900 justify-center p-10">
          {/* Branding section */}
        </View>
      )}
      <View className="flex-1 px-4">
        <Text className="font-bricolage-bold text-xl mt-4">Spendy AI</Text>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            animationDuration: 250,
            gestureEnabled: true,
          }}
        />
      </View>
    </View>
  );
};

export default _layout;
