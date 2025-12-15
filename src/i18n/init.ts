import { initReactI18next } from 'react-i18next';
import { defaultNS, fallbackLng, resources } from './resources';
import { getI18nInstance, tanstackLanguageDetector } from './utils';
import type { InitOptions } from 'i18next';

export const I18nInitialize = (options?: InitOptions) => {
	const instance = getI18nInstance();

	if (!instance.isInitialized) {
		instance
			.use(tanstackLanguageDetector())
			.use(initReactI18next)
			.init({
				resources,
				fallbackLng,
				defaultNS,
				interpolation: { escapeValue: false },
				initAsync: false,
				...options
			});
	}

	return instance;
};
