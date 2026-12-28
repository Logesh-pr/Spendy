import {
  View,
  Text,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Pressable,
  Alert,
} from "react-native";

import React, { useState } from "react";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useSignIn } from "@clerk/expo";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import SignOutBtn from "../../src/components/ui/SignOutBtn";
import GoogleBtn from "../../src/components/ui/GoogleBtn";
// Login validation schema
const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),

  password: z.string().min(1, "Password is required"),
});

const loginFields = [
  {
    name: "email",
    placeholder: "you@email.com",
    icon: "mail-outline",
    keyboardType: "email-address",
    autoCapitalize: "none",
    secureTextEntry: false,
  },
  {
    name: "password",
    placeholder: "Password",
    icon: "lock-closed-outline",
    keyboardType: "default",
    autoCapitalize: "none",
    secureTextEntry: true,
  },
];

const login = () => {
  const router = useRouter();
  const { signIn } = useSignIn();

  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values) => {
    try {
      setLoading(true);

      const { error } = await signIn.password({
        emailAddress: values.email.trim(),
        password: values.password,
      });

      if (error) {
        const errorMessage =
          error?.errors?.[0]?.longMessage ||
          error?.errors?.[0]?.message ||
          error.message ||
          "Unable to sign in. Please try again.";

        Alert.alert("Sign in failed", errorMessage);
        return;
      }

      if (signIn.status === "complete") {
        await signIn.finalize({
          navigate: () => router.replace("/"),
        });
      } else {
        Alert.alert(
          "Additional verification required",
          "Your sign-in requires another verification step. Please complete the required authentication.",
        );
      }
    } catch (error) {
      Alert.alert(
        "Sign in failed",
        error?.errors?.[0]?.longMessage ||
          error?.message ||
          "Something went wrong. Please try again.",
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
        <View className="w-full max-w-md self-center py-8">
          <View className="flex-row items-center flex-wrap">
            <Text className="font-bricolage-extrabold text-4xl">Welcome</Text>

            <View className="bg-highlighter rounded-lg p-2 ml-2">
              <Text className="font-bricolage-extrabold text-4xl">back</Text>
            </View>
          </View>

          <Text className="text-lg mt-2 text-light_muted_text font-dm-medium">
            Pick up where you left off.
          </Text>

          <GoogleBtn method="Sign in with google" />

          <View className="mt-8 flex-row justify-center items-center gap-x-2">
            <View className="flex-1 border-b border-gray-300" />

            <Text className="font-dm-medium text-sm text-light_muted_text">
              or with email
            </Text>

            <View className="flex-1 border-b border-gray-300" />
          </View>

          <View className="mt-4">
            {loginFields.map((field) => (
              <Controller
                key={field.name}
                control={control}
                name={field.name}
                render={({ field: { onChange, onBlur, value } }) => (
                  <View>
                    <View
                      className={`flex-row items-center border bg-white rounded-2xl px-4 mt-4 ${
                        errors[field.name]
                          ? "border-red-500"
                          : "border-light_border"
                      }`}
                    >
                      <Ionicons name={field.icon} size={20} color="#9CA3AF" />

                      <TextInput
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={field.placeholder}
                        placeholderTextColor="#9CA3AF"
                        keyboardType={field.keyboardType}
                        autoCapitalize={field.autoCapitalize}
                        secureTextEntry={field.secureTextEntry}
                        autoCorrect={false}
                        className="flex-1 py-5 ml-3 font-dm-medium text-black"
                      />
                    </View>

                    {errors[field.name] && (
                      <Text className="text-red-500 text-sm mt-2 ml-2">
                        {errors[field.name].message}
                      </Text>
                    )}
                  </View>
                )}
              />
            ))}
          </View>

          <View className="flex mt-4">
            <Text className="text-accent font-dm-semibold text-md self-end">
              Forgot Password?
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleSubmit(onSubmit)}
            disabled={loading}
            className={`w-full py-5 mt-8 rounded-full ${
              loading ? "bg-gray-400" : "bg-light_text"
            }`}
          >
            <Text className="text-white font-dm-semibold text-center text-lg">
              {loading ? "Signing in..." : "Sign in"}
            </Text>
          </TouchableOpacity>

          <View className="mt-6 flex-row justify-center items-center">
            <Text className="font-dm-medium text-light_muted_text">
              New to Spendy?
            </Text>

            <Pressable
              onPress={() => router.replace("/(auth)/signUp")}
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
