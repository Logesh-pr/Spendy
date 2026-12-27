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
import { Image } from "expo-image";
import { Ionicons, Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSignUp } from "@clerk/expo";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { signupSchema } from "../../src/schema/signup.schema";
const signup = () => {
  const router = useRouter();
  const { signUp } = useSignUp();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      setLoading(true);
      const parts = values.name.trim().split(/\s+/);

      const firstName = parts[0];
      const lastName = parts.slice(1).join(" ");

      const { error } = await signUp.password({
        firstName,
        lastName,
        emailAddress: values.email,
        password: values.password,
      });

      if (error) {
        throw error;
      }

      const { error: verificationError } =
        await signUp.verifications.sendEmailCode();

      if (verificationError) {
        throw verificationError;
      }

      router.push("/(auth)/verify-email");
    } catch (error) {
      Alert.alert(
        "Signup failed",
        error?.errors?.[0]?.longMessage ||
          error.message ||
          "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  };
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
            <Text className="font-bricolage-extrabold text-4xl">Let's get</Text>

            <View className="bg-highlighter rounded-lg p-2 ml-2">
              <Text className="font-bricolage-extrabold text-4xl">started</Text>
            </View>
          </View>
          <Text className="text-lg mt-2 text-light_muted_text font-dm-medium">
            Takes under a minute. No card needed.
          </Text>

          <TouchableOpacity className="w-full px-2 py-5 rounded-2xl border border-light_border bg-white mt-12 flex-row justify-center items-center gap-2">
            <Image
              source={require("../../assets/logo/google_g.png")}
              style={{ width: 18, height: 18 }}
            />
            <Text className="text-md  font-dm-medium">Sign up with google</Text>
          </TouchableOpacity>

          <View className="mt-8 flex-row justify-center items-center gap-x-2">
            <View className="flex-1 border-b border-gray-300"></View>
            <Text className="font-dm-medium text-sm text-light_muted_text">
              or with email
            </Text>
            <View className="flex-1 border-b border-gray-300"></View>
          </View>

          <View className="mt-4">
            <View className="flex-row items-center border border-light_border bg-white rounded-2xl px-4 mt-4">
              <Feather name="user" size={20} color="#9CA3AF" />
              <TextInput
                placeholder="your name"
                placeholderTextColor="#9CA3AF"
                className="flex-1 py-5 ml-3 font-dm-medium text-black"
              />
            </View>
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

            <View className="flex-row items-center border border-light_border bg-white rounded-2xl px-4 mt-4">
              <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
              <TextInput
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                className="flex-1 py-5 ml-3 font-dm-medium text-black"
              />
            </View>
            <View className="flex-row items-center border border-light_border bg-white rounded-2xl px-4 mt-4">
              <Ionicons name="lock-closed-outline" size={20} color="#9CA3AF" />
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry
                className="flex-1 py-5 ml-3 font-dm-medium text-black"
              />
            </View>
          </View>

          <TouchableOpacity
            disabled={loading}
            onPress={handleSubmit(onSubmit)}
            className="w-full py-5  bg-light_text mt-8 rounded-full"
          >
            <Text className="text-white font-dm-semibold text-center text-lg">
              {loading ? "Creating account..." : "Sign up"}
            </Text>
          </TouchableOpacity>

          <View className="mt-6 flex-row justify-center items-center ">
            <Text className=" font-dm-medium text-light_muted_text">
              Already have an account?
            </Text>
            <Pressable
              onPress={() => router.replace("/(auth)/login")}
              className="ps-2"
            >
              <Text className="text-light_text font-dm-bold border-b-4 border-highlighter">
                Sign in
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default signup;
