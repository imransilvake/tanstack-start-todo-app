import { createIsomorphicFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';
import Cookies from 'js-cookie';
import * as z from 'zod';
import i18n, { createInstance } from 'i18next';
import type { LanguageDetectorModule } from 'i18next';
import { KEYS } from '@/lib/constants';

const KEY = KEYS.LOCALE;
const localeValidator = z.union([z.literal('en'), z.literal('de')]);

export type Locale = z.infer<typeof localeValidator>;
export const locales: Locale[] = ['en', 'de'];

export const getLocaleCookie = createIsomorphicFn()
	.server(() => getCookie(KEY) as Locale | undefined)
	.client(() => Cookies.get(KEY) as Locale | undefined);

export const setLocaleCookie = createIsomorphicFn()
	.server((locale: Locale) => setCookie(KEY, locale))
	.client((locale: Locale) => Cookies.set(KEY, locale));

export const getI18nInstance = createIsomorphicFn()
	.server(() => createInstance())
	.client(() => i18n);

export const tanstackLanguageDetector = (): LanguageDetectorModule => ({
	type: 'languageDetector',
	detect: () => getLocaleCookie(),
	cacheUserLanguage: (language: Locale) => setLocaleCookie(language)
});
