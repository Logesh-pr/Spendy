import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import "../global.css";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";

//provider
import AppProviders from "../src/providers/AppProviders";

//context
// import { ThemeProvider, useTheme } from "../context/ThemeContext";
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  //   const { colorScheme, isThemeLoaded } = useTheme();
  const [loaded, error] = useFonts({
    // Bricolage Grotesque
    "Bricolage-Medium": require("../assets/fonts/Bricolage_Grotesque/BricolageGrotesque-Medium.ttf"),
    "Bricolage-Bold": require("../assets/fonts/Bricolage_Grotesque/BricolageGrotesque-Bold.ttf"),
    "Bricolage-ExtraBold": require("../assets/fonts/Bricolage_Grotesque/BricolageGrotesque-ExtraBold.ttf"),

    // DM Sans
    "DMSans-Regular": require("../assets/fonts/DM_sans/DMSans_18pt-Regular.ttf"),
    "DMSans-Medium": require("../assets/fonts/DM_sans/DMSans_18pt-Medium.ttf"),
    "DMSans-SemiBold": require("../assets/fonts/DM_sans/DMSans_18pt-SemiBold.ttf"),
    "DMSans-Bold": require("../assets/fonts/DM_sans/DMSans_24pt-Bold.ttf"),

    // Geist Mono
    "GeistMono-Regular": require("../assets/fonts/Geist_Mono/GeistMono-Regular.ttf"),
    "GeistMono-Medium": require("../assets/fonts/Geist_Mono/GeistMono-Medium.ttf"),
    "GeistMono-SemiBold": require("../assets/fonts/Geist_Mono/GeistMono-SemiBold.ttf"),

    // Plus Jakarta Sans
    "Jakarta-Regular": require("../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Regular.ttf"),
    "Jakarta-Medium": require("../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Medium.ttf"),
    "Jakarta-SemiBold": require("../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-SemiBold.ttf"),
    "Jakarta-Bold": require("../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-Bold.ttf"),
    "Jakarta-ExtraBold": require("../assets/fonts/Plus_Jakarta_Sans/PlusJakartaSans-ExtraBold.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <AppProviders>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: "#F5F2EC" }}
        edges={["top", "bottom"]}
      >
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
        </Stack>
      </SafeAreaView>
    </AppProviders>
  );
}
