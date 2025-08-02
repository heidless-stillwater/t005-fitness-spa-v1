'use client';

import React, {
  type FC,
  type ReactNode,
  useState,
  useEffect,
  useCallback,
  createContext,
} from 'react';
import { appThemes, type Theme } from '@/lib/themes';

export type ThemeMode = 'light' | 'dark';

interface ThemeState {
  themeName: string;
  mode: ThemeMode;
}

interface ThemeContextType extends ThemeState {
  theme: Theme;
  setTheme: (themeName: string) => void;
  setMode: (mode: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextType | null>(null);

const defaultThemeState: ThemeState = {
  themeName: 'Elevate Fitness',
  mode: 'light',
};

// This is the component that applies the theme to the document
const ThemeApplicator: FC<{ children: ReactNode }> = ({ children }) => {
  const { themeName, theme, mode } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(mode);

    if (theme.type === 'daisyui') {
      root.dataset.theme = themeName.toLowerCase();
    } else {
      root.removeAttribute('data-theme');
    }

    const cssVars = mode === 'dark' ? theme.cssVars.dark : theme.cssVars.light;
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value as string);
    });
  }, [themeName, theme, mode]);

  return <>{children}</>;
};

// This is the provider that manages the theme state
export const ThemeProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [themeState, setThemeState] = useState<ThemeState | null>(null);

  useEffect(() => {
    try {
      const savedState = localStorage.getItem('theme');
      if (savedState) {
        setThemeState(JSON.parse(savedState));
      } else {
        setThemeState(defaultThemeState);
      }
    } catch (error) {
      setThemeState(defaultThemeState);
    }
  }, []);

  const saveState = useCallback((state: ThemeState) => {
    try {
      localStorage.setItem('theme', JSON.stringify(state));
      setThemeState(state);
    } catch (error) {
      console.error('Failed to save theme to localStorage', error);
    }
  }, []);

  const setTheme = useCallback(
    (themeName: string) => {
      setThemeState(prevState => {
        if (!prevState) return null;
        const newState = { ...prevState, themeName };
        saveState(newState);
        return newState;
      });
    },
    [saveState]
  );

  const setMode = useCallback(
    (mode: ThemeMode) => {
      setThemeState(prevState => {
        if (!prevState) return null;
        const newState = { ...prevState, mode };
        saveState(newState);
        return newState;
      });
    },
    [saveState]
  );

  if (!themeState) {
    return null; // or a loading spinner
  }

  const currentTheme =
    appThemes[themeState.themeName as keyof typeof appThemes] ||
    appThemes['Elevate Fitness'];

  return (
    <ThemeContext.Provider
      value={{ ...themeState, theme: currentTheme, setTheme, setMode }}
    >
      <ThemeApplicator>{children}</ThemeApplicator>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
    const context = React.useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};
