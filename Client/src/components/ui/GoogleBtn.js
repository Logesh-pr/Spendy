import { View, Text, TouchableOpacity, Alert } from "react-native";
import { useState } from "react";
import { Image } from "expo-image";
import { useSignInWithGoogle } from "@clerk/expo/google";
import { useRouter } from "expo-router";

const GoogleBtn = ({ method }) => {
  const { startGoogleAuthenticationFlow } = useSignInWithGoogle();

  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    try {
      setLoading(true);

      const { createdSessionId, setActive } =
        await startGoogleAuthenticationFlow();

      if (createdSessionId && setActive) {
        await setActive({ session: createdSessionId });
        router.replace("/");
      }
    } catch (error) {
      if (error?.code === "SIGN_IN_CANCELLED" || error?.code === "-5") {
        return;
      }

      Alert.alert(
        "Google sign-in failed",
        error.message || "Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <TouchableOpacity
      onPress={handleGoogle}
      disabled={loading}
      className="w-full px-2 py-5 rounded-2xl border border-light_border bg-white mt-12 flex-row justify-center items-center gap-2"
    >
      <Image
        source={require("../../../assets/logo/google_g.png")}
        style={{ width: 18, height: 18 }}
      />

      <Text className="text-md font-dm-medium">
        {" "}
        {loading ? "Please wait..." : method}
      </Text>
    </TouchableOpacity>
  );
};

export default GoogleBtn;
