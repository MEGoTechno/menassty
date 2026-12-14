import { useEffect, useState } from "react";

/** theme: null = follow system, otherwise "light" | "dark". */
export default function useTheme() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme) root.setAttribute("data-theme", theme);
    return () => root.removeAttribute("data-theme");
  }, [theme]);

  const toggleTheme = () => {
    const dark =
      theme === "dark" || (!theme && matchMedia("(prefers-color-scheme:dark)").matches);
    setTheme(dark ? "light" : "dark");
  };

  return { theme, toggleTheme };
}
