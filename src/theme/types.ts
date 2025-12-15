import type { PropsWithChildren } from 'react';
import type { ITheme } from './utils';

export type IThemeContextVal = { theme: ITheme; setTheme: (val: ITheme) => void };
export type IThemeProviderProps = PropsWithChildren<{ theme: ITheme }>;
