import useLocalStorage from "../hooks/useLocalStorage";

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
    document.body.style.background = theme === "light" ? "#222" : "#fff";
    document.body.style.color = theme === "light" ? "#fff" : "#000";
  }

  return (
    <button onClick={toggleTheme} style={{ margin: "1rem" }}>
      🎨 Toggle Theme ({theme})
    </button>
  );
}
