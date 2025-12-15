import type { getRouter } from '@/router';
import type { QueryClient } from '@tanstack/react-query';
import type { i18n } from 'i18next';

export interface IRouterContext {
	queryClient: QueryClient;
	i18n: i18n;
}

declare module '@tanstack/react-router' {
	// eslint-disable-next-line @typescript-eslint/naming-convention
	interface Register {
		router: ReturnType<typeof getRouter>;
	}
}
