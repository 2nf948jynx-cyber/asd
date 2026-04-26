import { createContext, PropsWithChildren, useContext } from "react";
import { AppColors, colors } from "./colors";

type ThemeContextValue = {
  colors: AppColors;
};

const ThemeContext = createContext<ThemeContextValue>({ colors });

export function ThemeProvider({ children }: PropsWithChildren) {
  return <ThemeContext.Provider value={{ colors }}>{children}</ThemeContext.Provider>;
}

export function useAppTheme() {
  return useContext(ThemeContext);
}
