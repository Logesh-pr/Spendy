import { View, Text, Pressable, Alert } from "react-native";
import React, { useState } from "react";
import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";

const SignOutBtn = () => {
  const { signOut } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (loading) return;

    try {
      setLoading(true);

      await signOut();

      router.replace("/(auth)/login");
    } catch (error) {
      console.error("Logout failed:", error);

      Alert.alert(
        "Logout failed",
        "Something went wrong while signing out. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Pressable
      onPress={handleLogout}
      disabled={loading}
      className="px-6 py-4 rounded-full bg-red-500 text-white"
    >
      <Text className="text-white">
        {loading ? "Signing out..." : "Sign out"}
      </Text>
    </Pressable>
  );
};

export default SignOutBtn;
