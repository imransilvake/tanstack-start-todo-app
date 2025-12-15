import type { defaultNS, resources } from './resources';

export type Resources = typeof resources;

declare module 'i18next' {
	interface CustomTypeOptions {
		defaultNS: typeof defaultNS;
		resources: Resources;
	}
}
