import { Classes } from "@blueprintjs/core";

export type Theme = "light" | "dark";

const THEME_LOCAL_STORAGE_KEY = "mramos-dev-theme";

/**
 * The theme the visitor chose last, or their system setting if they never chose.
 * Older versions of the site stored a Blueprint class name ("bp4-dark", or "" for light).
 */
export const getInitialTheme = (): Theme => {
    const saved = localStorage.getItem(THEME_LOCAL_STORAGE_KEY);
    if (saved !== null) {
        return saved === "dark" || saved.endsWith("-dark") ? "dark" : "light";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

/** Remember the visitor's choice for their next visit. */
export const saveTheme = (theme: Theme) => {
    localStorage.setItem(THEME_LOCAL_STORAGE_KEY, theme);
};

/**
 * Apply the theme to <body>, so Blueprint's dialogs and popovers, which render
 * outside the app's root element, pick it up too.
 */
export const applyTheme = (theme: Theme) => {
    document.body.classList.toggle(Classes.DARK, theme === "dark");
};
