import React from "react";
import { useRecoilState } from "recoil";
import { themeAtom } from "../states/ThemeAtom";

export default function ThemeToggle() {
    const [theme, setTheme] = useRecoilState(themeAtom);

    function handleToggle() {
        setTheme(theme === "light" ? "dark" : "light");
        localStorage.setItem("theme", theme === "light" ? "dark" : "light");
        document.body.style.backgroundColor = theme === "light" ? "#fff" : "#333";
        console.log("Current theme:", theme);
    } 

    return (
        <div>
            <button onClick={handleToggle}>Toggle Theme</button>
        </div>
    )
    }