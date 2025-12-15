import type { defaultNS, resources } from '@/i18n/resources';

export type IResources = typeof resources;

declare module 'i18next' {
	// eslint-disable-next-line @typescript-eslint/naming-convention
	interface CustomTypeOptions {
		defaultNS: typeof defaultNS;
		resources: IResources;
	}
}
