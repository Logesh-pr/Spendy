import { Redirect } from "expo-router";
import { useAuth } from "@clerk/expo";
import { useMe } from "../src/hooks/useMe";

export default function HomeScreen() {
  const { isSignedIn } = useAuth();
  const { data: user } = useMe(!!isSignedIn);
  if (!isSignedIn) {
    return <Redirect href="/(auth)/login" />;
  }

  if (user?.onboardingStatus === "COMPLETED") {
    return <Redirect href="/(app)/dashboard" />;
  }

  return <Redirect href="/(onboarding)/salary" />;
}
