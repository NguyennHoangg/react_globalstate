import { atom } from "recoil";

const savedTheme = localStorage.getItem("theme") || "light";

export const themeAtom = atom({
    key: "theme",
    default: savedTheme,
});