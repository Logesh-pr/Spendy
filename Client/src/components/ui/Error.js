import { View, Text, Pressable } from "react-native";
import React from "react";

const Error = ({ refetch }) => {
  return (
    <View className="flex-1 items-center justify-center bg-light_background px-6">
      <Text className="text-lg font-semibold text-gray-900">
        Couldn't load your details
      </Text>

      <Text className="mt-2 text-center text-gray-500">
        Please check your connection and try again.
      </Text>

      <Pressable
        onPress={refetch && refetch}
        className="mt-5 rounded-xl bg-blue-500 px-6 py-3"
      >
        <Text className="font-semibold text-white">Try again</Text>
      </Pressable>
    </View>
  );
};

export default Error;
