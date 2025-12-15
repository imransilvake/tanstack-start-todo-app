import { createServerFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';
import * as z from 'zod';
import { KEYS } from '@/config/constants';

const KEY = KEYS.THEME;
const themeValidator = z.union([z.literal('light'), z.literal('dark')]);

export type ITheme = z.infer<typeof themeValidator>;

export const getThemeServerFn = createServerFn().handler(() => (getCookie(KEY) || 'light') as ITheme);
export const setThemeServerFn = createServerFn({ method: 'POST' })
	.inputValidator(themeValidator)
	.handler(({ data }) => setCookie(KEY, data));
