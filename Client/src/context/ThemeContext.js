import { createContext, useContext, useEffect, useState } from "react";

import { useColorScheme } from "nativewind";
import AsyncStorage from "@react-native-async-storage/async-storage";

const ThemeContext = createContext(null);

const THEME_KEY = "app-theme";

export function ThemeProvider({ children }) {
  const { colorScheme, setColorScheme } = useColorScheme();

  const [theme, setTheme] = useState("system");
  const [isThemeLoaded, setIsThemeLoaded] = useState(false);

  // Load saved theme
  useEffect(() => {
    async function loadTheme() {
      try {
        const savedTheme = await AsyncStorage.getItem(THEME_KEY);

        const initialTheme = savedTheme ?? "system";

        setTheme(initialTheme);
        setColorScheme(initialTheme);
      } catch (error) {
        console.log("Failed to load theme:", error);
        setColorScheme("system");
      } finally {
        setIsThemeLoaded(true);
      }
    }

    loadTheme();
  }, [setColorScheme]);

  // Change theme
  async function changeTheme(newTheme) {
    setTheme(newTheme);
    setColorScheme(newTheme);

    try {
      await AsyncStorage.setItem(THEME_KEY, newTheme);
    } catch (error) {
      console.log("Failed to save theme:", error);
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        colorScheme,
        changeTheme,
        isThemeLoaded,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return context;
}
