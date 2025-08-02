'use client';

import { useEffect, type FC, type ReactNode } from 'react';
import { useTheme } from '@/hooks/use-theme';

export const ThemeProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const { themeName, theme, mode } = useTheme();

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(mode);
    
    if (theme.type === 'daisyui') {
      root.dataset.theme = themeName;
    } else {
      root.removeAttribute('data-theme');
    }

    const cssVars = mode === 'dark' ? theme.cssVars.dark : theme.cssVars.light;
    Object.entries(cssVars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [themeName, theme, mode]);

  return <>{children}</>;
};
