export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
} as const;

export const DATE_LOCALE = 'en-US' as const;
export const PAGE_SIZE = 10;

export const ERROR_MESSAGES = {
	VALIDATION: {
		FAILED: 'Validation failed',
	},
	GENERIC: {
		SUBMIT_FAILED: 'Failed to submit',
		OPERATION_FAILED: 'Operation failed',
	},
} as const;

export const TODO_VALIDATION = {
	MIN_LENGTH: 5,
	MAX_LENGTH: 255,
} as const;

export const TODO_ERROR_MESSAGES = {
	FETCH_FAILED: 'Failed to fetch todo',
	FETCH_ALL_FAILED: 'Failed to fetch todos',
	CREATE_FAILED: 'Failed to create todo',
	UPDATE_FAILED: 'Failed to update todo',
	TOGGLE_FAILED: 'Failed to toggle todo',
	NOT_FOUND: 'Todo not found',
} as const;

export const KEYS = {
	THEME: 'theme-mode',
} as const;
