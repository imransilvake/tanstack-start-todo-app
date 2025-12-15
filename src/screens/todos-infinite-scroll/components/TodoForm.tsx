import { useRef, useState, useTransition } from 'react';
import { z } from 'zod';
import type { FormEvent } from 'react';
import type { ITodoFormProps } from '@/screens/todos-infinite-scroll/types';
import { todoSchema } from '@/screens/todos-infinite-scroll/utils/validation';
import { ERROR_MESSAGES } from '@/config/constants';

const TodoForm = ({ initialTitle, onSubmit, submitButtonText, submittingButtonText }: ITodoFormProps) => {
	const inputRef = useRef<HTMLInputElement>(null);
	const [isPending, startTransition] = useTransition();
	const [error, setError] = useState<string | null>(null);

	const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
		e.preventDefault();
		setError(null);

		startTransition(async () => {
			try {
				const title = inputRef.current?.value;
				if (!title || typeof title !== 'string') {
					setError(ERROR_MESSAGES.VALIDATION.FAILED);
					return;
				}

				const validatedData = todoSchema.parse({ title });
				await onSubmit(validatedData.title);
			} catch (err) {
				if (err instanceof z.ZodError) {
					setError(err.issues[0].message);
				} else {
					setError(err instanceof Error ? err.message : ERROR_MESSAGES.GENERIC.SUBMIT_FAILED);
				}
			}
		});
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-4">
			<div>
				<label htmlFor="title" className="block text-sm font-medium mb-2">
					Title
				</label>
				<input
					autoFocus
					ref={inputRef}
					id="title"
					type="text"
					placeholder="Enter todo title"
					className="w-full px-4 py-2 border border-gray-300 rounded-md"
					defaultValue={initialTitle}
					disabled={isPending}
				/>
			</div>
			{error && <div className="text-red-500 text-sm">{error}</div>}
			<div className="flex gap-4">
				<button type="submit" className="px-6 py-2 bg-gray-200 text-gray-800 rounded-md" disabled={isPending}>
					{isPending ? submittingButtonText : submitButtonText}
				</button>
			</div>
		</form>
	);
};

export default TodoForm;
