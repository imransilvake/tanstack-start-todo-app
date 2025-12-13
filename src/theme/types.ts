import type { PropsWithChildren } from 'react';
import type { T as Theme } from './utils';

export type ThemeContextVal = { theme: Theme; setTheme: (val: Theme) => void };
export type ThemeProviderProps = PropsWithChildren<{ theme: Theme }>;
