import { useTheme } from "../theme/ThemeContext";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return (
    <button className="theme-toggle" onClick={toggle} title={`Переключить на ${next === "dark" ? "тёмную" : "светлую"} тему`}>
      {theme === "light" ? "🌙" : "☀️"}
    </button>
  );
}
