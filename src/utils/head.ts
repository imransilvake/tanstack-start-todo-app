import type { i18n } from 'i18next';
import appCss from '@/styles.css?url';

export const getHead = (i18n: i18n) => ({
	meta: [
		// Essential
		{ charSet: 'utf-8' },
		{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
		{ title: i18n.t('app_title') },

		// SEO
		{ name: 'description', content: i18n.t('app_description') },
		{ name: 'robots', content: 'index, follow' }
	],
	links: [
		{ rel: 'stylesheet', href: appCss },
		{ rel: 'icon', href: '/favicon.ico' },
		{ rel: 'apple-touch-icon', href: '/favicon.ico' },
		{ rel: 'manifest', href: '/manifest.json' }
	]
});
