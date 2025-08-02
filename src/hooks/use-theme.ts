'use client';

import { appThemes, type Theme } from '@/lib/themes';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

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

const defaultThemeState: ThemeState = {
  themeName: 'Elevate Fitness',
  mode: 'light',
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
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
      {children}
    </ThemeContext.Provider>
  );
};

// This is a dummy provider to wrap the context provider
export const AppThemeProvider = ({ children }: { children: React.ReactNode }) => {
  return <ThemeContextProvider>{children}</ThemeContextProvider>;
};
