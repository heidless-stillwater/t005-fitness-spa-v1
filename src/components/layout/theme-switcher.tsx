'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTheme } from '@/components/layout/theme-provider';
import { Check, Moon, Palette, Sun, type LucideIcon } from 'lucide-react';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { appThemes, type Theme } from '@/lib/themes';

const ThemeIcon = ({
  theme,
  ...props
}: { theme: Theme } & React.ComponentProps<LucideIcon>) => {
  if (theme.symbol === 'circle')
    return (
      <svg
        {...props}
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="5" cy="5" r="5" fill={theme.swatch} />
      </svg>
    );

  if (theme.symbol === 'square')
    return (
      <svg
        {...props}
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="10" height="10" rx="2" fill={theme.swatch} />
      </svg>
    );

  if (theme.symbol === 'star')
    return (
      <svg
        {...props}
        viewBox="0 0 10 10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 0L6.12257 3.45492H9.75528L6.81636 5.59017L7.93893 9.04508L5 6.90983L2.06107 9.04508L3.18364 5.59017L0.244718 3.45492H3.87743L5 0Z"
          fill={theme.swatch}
        />
      </svg>
    );

  return (
    <div
      {...props}
      className="size-2.5 rounded-full"
      style={{ backgroundColor: theme.swatch }}
    />
  );
};

export const ThemeSwitcher = () => {
  const { themeName, theme, setTheme, mode, setMode } = useTheme();

  const isChecked = mode === 'dark';
  const onCheckedChange = (checked: boolean) =>
    setMode(checked ? 'dark' : 'light');

  const categories = Object.values(appThemes).reduce(
    (acc, theme) => {
      if (!acc[theme.category]) {
        acc[theme.category] = [];
      }
      acc[theme.category].push(theme);
      return acc;
    },
    {} as Record<string, Theme[]>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
          <div className="flex w-full items-center justify-between">
            <LabelWithIcon Icon={Sun}>Light</LabelWithIcon>
            <Switch
              checked={isChecked}
              onCheckedChange={onCheckedChange}
              className="h-5 w-9"
            />
            <LabelWithIcon Icon={Moon}>Dark</LabelWithIcon>
          </div>
        </DropdownMenuItem>
        <DropdownMenuSeparator />

        <ThemeSubMenu
          title="Primary Colors"
          themes={categories['Primary Colors']}
          currentTheme={theme}
          onThemeSelect={setTheme}
        />
        <ThemeSubMenu
          title="DaisyUI Themes"
          themes={categories['DaisyUI']}
          currentTheme={theme}
          onThemeSelect={setTheme}
        />
        <ThemeSubMenu
          title="Bespoke"
          themes={categories['Bespoke']}
          currentTheme={theme}
          onThemeSelect={setTheme}
        />
        <ThemeSubMenu
          title="Greyscale"
          themes={categories['Greyscale']}
          currentTheme={theme}
          onThemeSelect={setTheme}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const LabelWithIcon = ({
  Icon,
  children,
}: {
  Icon: LucideIcon;
  children: string;
}) => (
  <label className="flex cursor-pointer items-center gap-2">
    <Icon className="size-4" />
    <span className="text-sm">{children}</span>
  </label>
);

const ThemeSubMenu = ({
  title,
  themes,
  currentTheme,
  onThemeSelect,
}: {
  title: string;
  themes: Theme[];
  currentTheme: Theme;
  onThemeSelect: (themeName: string) => void;
}) => (
  <DropdownMenuSub>
    <DropdownMenuSubTrigger>{title}</DropdownMenuSubTrigger>
    <DropdownMenuPortal>
      <DropdownMenuSubContent>
        {themes.map((theme) => (
          <DropdownMenuItem
            key={theme.name}
            onSelect={() => onThemeSelect(theme.name)}
          >
            <ThemeIcon theme={theme} className="mr-2 size-2.5" />
            <span>{theme.name}</span>
            {currentTheme.name === theme.name && (
              <Check className="ml-auto size-4" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuSubContent>
    </DropdownMenuPortal>
  </DropdownMenuSub>
);
