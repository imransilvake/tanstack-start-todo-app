import { createIsomorphicFn } from '@tanstack/react-start';
import { getCookie, setCookie } from '@tanstack/react-start/server';
import Cookies from 'js-cookie';
import * as z from 'zod';
import i18n, { createInstance } from 'i18next';
import type { LanguageDetectorModule } from 'i18next';
import { KEYS } from '@/lib/constants';

const KEY = KEYS.LOCALE;
const _localeValidator = z.union([z.literal('en'), z.literal('de')]);

export type ILocale = z.infer<typeof _localeValidator>;
export const locales: ILocale[] = ['en', 'de'];

export const getLocaleCookie = createIsomorphicFn()
	.server(() => getCookie(KEY) as ILocale | undefined)
	.client(() => Cookies.get(KEY) as ILocale | undefined);

export const setLocaleCookie = createIsomorphicFn()
	.server((locale: ILocale) => setCookie(KEY, locale))
	.client((locale: ILocale) => Cookies.set(KEY, locale));

export const getI18nInstance = createIsomorphicFn()
	.server(() => createInstance())
	.client(() => i18n);

export const tanstackLanguageDetector = (): LanguageDetectorModule => ({
	type: 'languageDetector',
	detect: () => getLocaleCookie(),
	cacheUserLanguage: (language: ILocale) => setLocaleCookie(language)
});
