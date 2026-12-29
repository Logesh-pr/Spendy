import { View, Text, ActivityIndicator } from "react-native";
import React from "react";

const Loader = ({ message }) => {
  return (
    <View className="flex-1 items-center justify-center bg-light_background">
      <ActivityIndicator size="large" className="text-accent" />
      {message && <Text className="mt-3 text-gray-500">{message}</Text>}
    </View>
  );
};

export default Loader;
