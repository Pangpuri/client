import { createContext, useState, useContext, ReactNode } from "react";

type Theme = "light" | "dark";
const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "light",
  toggle: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  // อ่านค่า default theme จาก .env
  const defaultTheme = (import.meta.env.VITE_DEFAULT_THEME as Theme) || "light";
  const [theme, setTheme] = useState<Theme>(defaultTheme);

  const toggle = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      <div
        className={
          theme === "light"
            ? "bg-white text-black min-h-screen"
            : "bg-black text-white min-h-screen"
        }
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
