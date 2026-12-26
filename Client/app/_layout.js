import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import "../global.css";

import { Stack } from "expo-router";

//provider
import AppProviders from "../src/providers/AppProviders";

//context
// import { ThemeProvider, useTheme } from "../context/ThemeContext";

export default function RootLayout() {
  //   const { colorScheme, isThemeLoaded } = useTheme();

  return (
    <AppProviders>
      <SafeAreaView
        style={{ flex: 1, backgroundColor: "white" }}
        edges={["top", "bottom"]}
      >
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
      </SafeAreaView>
    </AppProviders>
  );
}
