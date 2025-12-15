import { DATE_FORMAT_OPTIONS } from '@/config/constants';
import { getLocaleCookie } from '@/i18n/utils';

export const formatTodoDate = (date: Date | string): string => {
	const locale = getLocaleCookie();
	return new Date(date).toLocaleDateString(locale, DATE_FORMAT_OPTIONS);
};
