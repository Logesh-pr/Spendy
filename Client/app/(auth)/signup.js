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

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),

    mode: "onSubmit",
    reValidateMode: "onChange",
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
        ...(lastName && { lastName }),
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

      router.push("/(auth)/verifyEmail");
    } catch (error) {
      const clerkError = error?.errors?.[0];

      if (clerkError?.code === "form_identifier_exists") {
        setError("email", {
          type: "server",
          message: "This email is already registered",
        });
      } else {
        Alert.alert(
          "Signup failed",
          clerkError?.longMessage || error.message || "Something went wrong",
        );
      }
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
            {[
              {
                name: "name",
                placeholder: "your name",
                icon: <Feather name="user" size={20} color="#9CA3AF" />,
              },
              {
                name: "email",
                placeholder: "you@email.com",
                icon: (
                  <Ionicons name="mail-outline" size={20} color="#9CA3AF" />
                ),
                keyboardType: "email-address",
              },
              {
                name: "password",
                placeholder: "Password",
                icon: (
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#9CA3AF"
                  />
                ),
                secureTextEntry: true,
              },
              {
                name: "confirmPassword",
                placeholder: "Confirm Password",
                icon: (
                  <Ionicons
                    name="lock-closed-outline"
                    size={20}
                    color="#9CA3AF"
                  />
                ),
                secureTextEntry: true,
              },
            ].map((field) => (
              <View key={field.name}>
                <View
                  key={field.name}
                  className={`flex-row items-center bg-white rounded-2xl px-4 mt-4 border ${
                    errors[field.name]
                      ? "border-red-500"
                      : "border-light_border"
                  }`}
                >
                  {field.icon}

                  <Controller
                    control={control}
                    name={field.name}
                    render={({ field: { onChange, onBlur, value } }) => (
                      <TextInput
                        value={value}
                        onChangeText={onChange}
                        onBlur={onBlur}
                        placeholder={field.placeholder}
                        placeholderTextColor="#9CA3AF"
                        keyboardType={field.keyboardType || "default"}
                        autoCapitalize="none"
                        secureTextEntry={field.secureTextEntry || false}
                        className="flex-1 py-5 ml-3 font-dm-medium text-black"
                      />
                    )}
                  />
                </View>
                {errors[field.name] && (
                  <Text className="text-red-500 text-sm mt-2 ml-2 font-dm-medium">
                    {errors[field.name].message}
                  </Text>
                )}
              </View>
            ))}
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
