import { useRouter } from '@tanstack/react-router';
import { createContext, use } from 'react';
import { setThemeServerFn } from './utils';
import type { ThemeContextVal, ThemeProviderProps } from './types';
import type { T as Theme } from './utils';

const ThemeContext = createContext<ThemeContextVal | null>(null);

export const ThemeProvider = (props: ThemeProviderProps) => {
	const { children, theme } = props;
	const router = useRouter();
	const setTheme = async (val: Theme) => {
		await setThemeServerFn({ data: val });
		router.invalidate();
	};
	return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
	const val = use(ThemeContext);
	if (!val) throw new Error('useTheme called outside of ThemeProvider!');
	return val;
};
