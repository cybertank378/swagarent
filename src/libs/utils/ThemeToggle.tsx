//File: src/libs/utils/ThemeToggle.tsx
"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
    const { theme, setTheme, systemTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    if (!mounted) return null; // Avoid hydration mismatch

    const currentTheme = theme === "system" ? systemTheme : theme;

    return (
        <button
            type="button"
            onClick={() => setTheme(currentTheme === "dark" ? "light" : "dark")}
            className="px-4 py-2 border rounded"
        >
            {currentTheme === "dark" ? "🌞 Light Mode" : "🌚 Dark Mode"}
        </button>
    );
}
