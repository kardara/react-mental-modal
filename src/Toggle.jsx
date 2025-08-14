import { createContext, useContext, useState } from "react";

const ThemeContext = createContext("light");

export default function Toggle() {
  const [theme, setTheme] = useState("light");
  return (
    <>
      <ThemeContext value={theme}>
        <Form />
      </ThemeContext>
      <Button
        onClick={() => {
          setTheme(theme === "dark" ? "light" : "dark");
        }}
      >
        Toggle theme
      </Button>
    </>
  );
}

function Button({ children, onClick }) {
  const theme = useContext(ThemeContext);
  const className = "button-" + theme;
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}
