export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
} as const;

export const DATE_LOCALE = 'en-US' as const;

export const ERROR_MESSAGES = {
	VALIDATION: {
		FAILED: 'Validation failed',
	},
	GENERIC: {
		SUBMIT_FAILED: 'Failed to submit',
		OPERATION_FAILED: 'Operation failed',
	},
} as const;
