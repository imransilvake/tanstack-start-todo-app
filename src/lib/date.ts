import { DATE_FORMAT_OPTIONS, DATE_LOCALE } from './constants';

export const formatTodoDate = (date: Date | string): string => {
	return new Date(date).toLocaleDateString(DATE_LOCALE, DATE_FORMAT_OPTIONS);
};
