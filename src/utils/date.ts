import dayjs from 'dayjs';
import 'dayjs/locale/de';
import 'dayjs/locale/en';
import 'dayjs/locale/es';
import 'dayjs/locale/fr';
import calendar from 'dayjs/plugin/calendar';
import LocalizedFormat from 'dayjs/plugin/localizedFormat';
import timezone from 'dayjs/plugin/timezone';
import utc from 'dayjs/plugin/utc';

import { getLocaleCookie } from '@/i18n/utils';

dayjs.extend(timezone);
dayjs.extend(utc);
dayjs.extend(calendar);
dayjs.extend(LocalizedFormat);

const locale = getLocaleCookie();
dayjs.locale(locale);

const getTimezone = () => dayjs.tz.guess();
const getISODate = (date?: Date) => dayjs(date).toISOString();
const getHour = (date?: string | Date) => dayjs(date).hour();
const dateFormat1 = (date: string | Date): string => dayjs(date).format('ll');
const dateFormat2 = (date: string | Date): string => dayjs(date).format('h:mm A');
const dateFormat3 = (date: string | Date): string => dayjs(date).format('[Today] hh:mm A');
const dateCalendar = (date: string | Date) =>
	dayjs(date).calendar(undefined, {
		sameDay: 'h:mm A', // 2:30 AM
		lastDay: '[Yesterday at] h:mm A', // Yesterday at 2:30 AM
		lastWeek: '[Last] dddd [at] h:mm A', // Last Monday at 2:30 AM
		nextDay: '[Tomorrow at] h:mm A', // Tomorrow at 2:30 AM
		nextWeek: 'dddd [at] h:mm A', // Sunday at 2:30 AM
		sameElse: 'LLL' // August 16, 2018 2:30 AM
	});

export { dateCalendar, dateFormat3, getISODate, dateFormat1, dateFormat2, getTimezone, getHour };
