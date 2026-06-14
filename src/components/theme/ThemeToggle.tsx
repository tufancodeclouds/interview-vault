"use client";

import { useEffect, useState }
    from "react";

import {
    Moon,
    Sun,
} from "lucide-react";

import { useTheme } from "next-themes";

export default function ThemeToggle() {
    const {
        resolvedTheme,
        setTheme,
    } = useTheme();

    const [mounted, setMounted] =
        useState(false);

    useEffect(() => {
        const timeout =
            window.setTimeout(() => {
                setMounted(true);
            }, 0);

        return () =>
            window.clearTimeout(
                timeout
            );
    }, []);

    if (!mounted) {
        return (
            <button
                aria-label="Toggle theme"
                className="
                text-white
        cursor-pointer
        "
            >
                <Moon size={18} />
            </button>
        );
    }

    const isDark =
        resolvedTheme === "dark";

    return (
        <button
            aria-label="Toggle theme"
            onClick={() =>
                setTheme(
                    isDark
                        ? "light"
                        : "dark"
                )
            }
            className="
        text-white
        cursor-pointer
        "
        >
            {isDark
                ? <Sun size={18} />
                : <Moon size={18} />}
        </button>
    );
}
