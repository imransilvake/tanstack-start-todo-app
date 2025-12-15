import { useRouter } from '@tanstack/react-router';
import { createContext, use } from 'react';
import { setThemeServerFn } from './utils';
import type { IThemeContextVal, IThemeProviderProps } from '@/theme/types/index';
import type { ITheme } from './utils';

const ThemeContext = createContext<IThemeContextVal | null>(null);

export const ThemeProvider = (props: IThemeProviderProps) => {
	const { children, theme } = props;
	const router = useRouter();
	const setTheme = async (val: ITheme) => {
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
