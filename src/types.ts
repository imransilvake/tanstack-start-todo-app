import type { getRouter } from './router';
import type { QueryClient } from '@tanstack/react-query';
import type { i18n } from 'i18next';

export interface RouterContext {
	queryClient: QueryClient;
	i18n: i18n;
}

declare module '@tanstack/react-router' {
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
