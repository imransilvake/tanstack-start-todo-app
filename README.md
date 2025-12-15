# TanStack Start Todos

Frontend application built with TanStack Start, demonstrating SSR and modern React patterns.

## Tech Stack

- **Framework:** TanStack Start (React 19, SSR)
- **Routing:** TanStack Router (file-based)
- **Data Fetching:** TanStack Query v5
- **Validation:** Zod v4
- **Styling:** Tailwind CSS v4
- **Components:** Radix UI primitives
- **Icons:** Lucide React
- **Build:** Vite 7

## Directory Structure

```
src/
├── lib/                  # App-wide utilities, constants, helpers
├── components/
│   ├── atoms/            # Reusable UI primitives (Button, Table, etc.)
│   └── layout/           # Layout components (Header, NotFound)
├── theme/                # Theme provider and utilities
├── screens/              # Feature modules
│   └── [feature]/
│       ├── components/   # Feature-specific components
│       ├── hooks/        # Feature-specific hooks
│       ├── lib/          # Feature-specific utilities
│       └── types/        # Feature-specific types
└── routes/               # TanStack Router file-based routes
```

### Feature `lib/` vs Global `lib/`

| Location                     | Purpose                                  | Example                                     |
| ---------------------------- | ---------------------------------------- | ------------------------------------------- |
| `src/lib/`                   | App-wide utilities, constants, helpers   | `constants.ts`, `utils.ts`, `validation.ts` |
| `src/screens/[feature]/lib/` | Feature-scoped logic, validation schemas | `todos/lib/validation.ts`                   |

**Rule:** If it's used by multiple features → `src/lib/`. If it's feature-specific → `src/screens/[feature]/lib/`.

## Import Conventions

### Path Aliases

- Use `@/` alias for all imports except same-folder siblings
- Same-folder siblings use relative `./`

```typescript
// ✅ Correct
import TodoListItem from './TodoListItem';
import { Button } from '@/components/atoms/Button';
import { useToggleTodoMutation } from '@/screens/todos/hooks/useToggleTodoMutation';
import { ROUTES } from '@/lib/routes';

// ❌ Avoid parent-relative imports
import { someUtil } from '../lib/utils';
import type { Todo } from '../../types';
```

### No Barrel Files

Avoid `index.ts` re-exports. Import directly from source files.

Barrel files (`index.ts` that re-export modules) cause performance issues:

- **Circular dependencies** — files importing from their own barrel create cycles
- **Bundle bloat** — importing one item loads the entire module graph
- **Slow builds** — Atlassian saw 75% faster builds after removing barrels
- **Tree-shaking issues** — bundlers struggle to eliminate unused code

```typescript
// ✅ Direct imports
import { Button } from '@/components/atoms/Button';
import { todoSchema } from '@/screens/todos/lib/validation';

// ❌ Barrel imports
import { Button, Badge } from '@/components/atoms';
```

## Code Patterns

### Query Keys

Use centralized query key factory from `@/lib/query-keys`:

```typescript
import { todoKeys } from '@/lib/query-keys';

// Usage
queryKey: todoKeys.infinite();
queryKey: todoKeys.detail(id);
```

### Mutations with Optimistic Updates

- Cancel in-flight queries before optimistic update
- Store previous data for rollback
- Rollback on error
- Invalidate on settled

```typescript
export const useToggleTodoMutation = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (todoId: number) => api.toggleTodo(todoId),
		onMutate: async (todoId) => {
			await queryClient.cancelQueries({ queryKey: todoKeys.infinite() });
			const previousTodos = queryClient.getQueryData(todoKeys.infinite());
			// ... optimistic update
			return { previousTodos };
		},
		onError: (err, _, context) => {
			if (context?.previousTodos) {
				queryClient.setQueryData(todoKeys.infinite(), context.previousTodos);
			}
		},
		onSettled: async () => {
			await queryClient.invalidateQueries({ queryKey: todoKeys.infinite() });
		}
	});
};
```

### Route Loaders

- Prefetch data in loaders for SSR
- Use `errorComponent` for error states

```typescript
export const Route = createFileRoute('/todos/')({
	component: TodosRoute,
	loader: () => fetchTodos(),
	errorComponent: ErrorComponent
});
```

### Component Types

- Define interfaces in `types/index.ts` within the feature
- Import with `type` keyword

```typescript
import type { TodoListItemProps } from '@/screens/todos/types';
```

## TypeScript Rules

- Strict mode enabled
- No `any` type
- Use `T[]` syntax for arrays (not `Array<T>`)
- Use `type` imports for type-only imports

## File Naming Conventions

| File Type          | Case                        | Example                            |
| ------------------ | --------------------------- | ---------------------------------- |
| React components   | PascalCase                  | `TodoListItem.tsx`, `Button.tsx`   |
| Hooks              | camelCase with `use` prefix | `useToggleTodoMutation.ts`         |
| Utilities          | kebab-case or camelCase     | `query-keys.ts`, `utils.ts`        |
| Constants          | kebab-case or camelCase     | `constants.ts`                     |
| Types (standalone) | kebab-case                  | `index.ts` in `types/` folder      |
| Test files         | Match source + suffix       | `Button.test.tsx`, `utils.spec.ts` |

**Rule:** If it renders JSX → PascalCase. If it's a utility/config → lowercase or kebab-case.

## Component Conventions

- Use functional components with hooks
- Props interfaces named `[Component]Props`
- Use `useMemo` for expensive computations
- Prefer named exports for utilities, default exports for components
- Use `cn()` utility from `@/lib/utils` for conditional classes

## Styling

- Tailwind CSS v4 with CSS variables
- Dark mode via class strategy (`dark:` prefix)
- Use `class-variance-authority` for component variants
- Radix UI for accessible primitives

## Error Handling

- Validate at boundaries (API calls, form submission)
- Don't over-validate mid-component when types guarantee correctness
- Show user-facing error messages, not technical errors
- Include retry mechanisms for recoverable errors

## Testing & Code Coverage

### Running Tests

```bash
# Run tests once
yarn test

# Run tests in watch mode
yarn test:watch

# Run tests with coverage report
yarn test:coverage
```

### Coverage Reports

After running `yarn test:coverage`, reports are generated in the `./coverage` directory:

| Report    | Location                          | Description                      |
| --------- | --------------------------------- | -------------------------------- |
| HTML      | `coverage/index.html`             | Interactive browser-based report |
| Text      | Terminal output                   | Quick summary in console         |
| JSON      | `coverage/coverage-final.json`    | Machine-readable coverage data   |
| Cobertura | `coverage/cobertura-coverage.xml` | CI/CD integration (GitLab, etc.) |

### Coverage Thresholds

The project enforces minimum coverage thresholds:

| Metric     | Threshold |
| ---------- | --------- |
| Lines      | 50%       |
| Functions  | 50%       |
| Branches   | 40%       |
| Statements | 50%       |

Tests will fail if coverage drops below these thresholds.

### Coverage Scope

Coverage is collected for:

- `src/components/**/*.{ts,tsx}`

Excluded from coverage:

- Test files (`*.test.ts`, `*.spec.tsx`)
- Barrel exports (`index.ts`)
- Route files (`src/routes/**`)

## Don't

- Don't put business logic in components
- Don't use inline styles
- Don't add redundant runtime type checks when TypeScript guarantees types
