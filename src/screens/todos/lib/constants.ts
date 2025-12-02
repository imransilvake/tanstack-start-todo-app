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
