import {
  View,
  Text,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Pressable,
} from "react-native";
import React from "react";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
const login = () => {
  const router = useRouter();
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      <ScrollView
        className="flex-1 bg-light_background"
        contentContainerStyle={{
          flexGrow: 1,
          paddingBottom: 30,
        }}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        automaticallyAdjustKeyboardInsets={Platform.OS === "ios"}
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-md self-center  py-8">
          <View className="flex-row items-center flex-wrap ">
            <Text className="font-bricolage-extrabold text-4xl">Welcome</Text>

            <View className="bg-highlighter rounded-lg p-2 ml-2">
              <Text className="font-bricolage-extrabold text-4xl">back</Text>
            </View>
          </View>
          <Text className="text-lg mt-2 text-light_muted_text font-dm-medium">
            Pick up where you left off.
          </Text>

          <TouchableOpacity className="w-full px-2 py-5 rounded-2xl border border-light_border bg-white mt-12 flex-row justify-center items-center gap-2">
            <Image
              source={require("../../assets/logo/google_g.png")}
              style={{ width: 18, height: 18 }}
            />
            <Text className="text-md  font-dm-medium">Sign in with google</Text>
          </TouchableOpacity>

          <View className="mt-8 flex-row justify-center items-center gap-x-2">
            <View className="flex-1 border-b border-gray-300"></View>
            <Text className="font-dm-medium text-sm text-light_muted_text">
              or with email
            </Text>
            <View className="flex-1 border-b border-gray-300"></View>
          </View>

          <View className="mt-4">
            {/* Email Input */}
            <View className="flex-row items-center border border-light_border bg-white rounded-2xl px-4 mt-4">
              <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
              <TextInput
                placeholder="you@email.com"
                placeholderTextColor="#9CA3AF"
                keyboardType="email-address"
                autoCapitalize="none"
                className="flex-1 py-5 ml-3 font-dm-medium text-black"
              />
            </View>

            {/* Password Input */}
            <View className="flex-row items-center border border-light_border bg-white rounded-2xl px-4 mt-4">
              <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
              <TextInput
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                className="flex-1 py-5 ml-3 font-dm-medium text-black"
              />
            </View>
          </View>
          <View className="flex mt-4">
            <Text className=" text-accent font-dm-semibold text-md self-end">
              Forgot Password?
            </Text>
          </View>
          <TouchableOpacity className="w-full py-5  bg-light_text mt-8 rounded-full">
            <Text className="text-white font-dm-semibold text-center text-lg">
              Sign in
            </Text>
          </TouchableOpacity>

          <View className="mt-6 flex-row justify-center items-center ">
            <Text className=" font-dm-medium text-light_muted_text">
              New to Spendy?
            </Text>
            <Pressable
              onPress={() => router.replace("/(auth)/signup")}
              className="ps-2"
            >
              <Text className="text-light_text font-dm-bold border-b-4 border-highlighter">
                Create an account
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default login;
