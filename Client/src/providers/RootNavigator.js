import { Stack } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "@clerk/expo";
import { Pressable, Text } from "react-native";

import { useMe } from "../../src/hooks/useMe";

export default function RootNavigator() {
  const { isLoaded, isSignedIn } = useAuth();

  const {
    data: user,
    isPending,
    isError,
    refetch,
  } = useMe(isLoaded && !!isSignedIn);

  if (!isLoaded || (isSignedIn && isPending)) {
    return (
      <View className="flex-1 items-center justify-center bg-light_background">
        <ActivityIndicator size="medium" />
      </View>
    );
  }

  if (isSignedIn && isError) {
    return (
      <View className="flex-1 items-center justify-center bg-light_background">
        <Text className="text-lg font-dm-medium">
          Unable to connect to Spendy AI.
        </Text>
        <Pressable
          onPress={() => refetch()}
          className="px-6 py-4 rounded-xl bg-blue-500 mt-4"
        >
          <Text className="text-white font-dm-medium">Try again</Text>
        </Pressable>
      </View>
    );
  }

  const onboardingComplete = user?.data?.onboardingStatus === "COMPLETED";
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />

      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>

      <Stack.Protected guard={!!isSignedIn && !onboardingComplete}>
        <Stack.Screen name="(onboarding)" />
      </Stack.Protected>

      <Stack.Protected guard={!!isSignedIn && onboardingComplete}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
    </Stack>
  );
}
