# Tanstack Start Todos

A full-stack todo application built with TanStack Start, TanStack Query, and Drizzle ORM.

## Code Style Patterns

### Directory Structure

```
src/
├── lib/              # Shared utilities (app-wide)
├── components/       # UI components (atoms and shared) (app-wide)
├── types/            # Shared types
├── screens/          # Feature modules
│   └── todos/
│       ├── api/     		# Server functions
│       ├── components/ 	# Feature-specific components
│       ├── hooks/    		# Feature-specific hooks
│       ├── lib/      		# Feature-specific utilities
│       └── types/    		# Feature-specific types
└── routes/           # TanStack Router file-based routes
```

### Feature `lib/` vs Global `lib/`

| Location                     | Purpose                                  | Example                                     |
| ---------------------------- | ---------------------------------------- | ------------------------------------------- |
| `src/lib/`                   | App-wide utilities, constants, helpers   | `constants.ts`, `utils.ts`, `validation.ts` |
| `src/screens/[feature]/lib/` | Feature-scoped logic, validation schemas | `todos/lib/validation.ts`                   |

**Rule:** If it's used by multiple features → `src/lib/`. If it's feature-specific → `src/screens/[feature]/lib/`.

### Imports: Avoid Barrel Files

Barrel files (`index.ts` that re-export modules) cause performance issues:

- **Circular dependencies** — files importing from their own barrel create cycles
- **Bundle bloat** — importing one item loads the entire module graph
- **Slow builds** — Atlassian saw 75% faster builds after removing barrels
- **Tree-shaking issues** — bundlers struggle to eliminate unused code

```ts
// ✅ Direct imports (preferred)
import { Button } from '@/components/atoms/button';
import { todoSchema } from '@/screens/todos/lib/validation';

// ❌ Barrel imports (avoid)
import { Button, Badge } from '@/components/atoms';
import { todoSchema } from '@/screens/todos/lib';
```

### Import Conventions

Use **path aliases (`@/`)** for all imports, except for **same-folder siblings** which use relative (`./`).

| Import Target  | Style         | Example                                                   |
| -------------- | ------------- | --------------------------------------------------------- |
| Same folder    | Relative `./` | `import TodoListItem from './TodoListItem';`              |
| Parent folder  | Alias `@/`    | `import { createTodo } from '@/screens/todos/api';`       |
| Other features | Alias `@/`    | `import { TodosList } from '@/screens/todos/components';` |
| Shared code    | Alias `@/`    | `import { ROUTES } from '@/lib';`                         |

```ts
// ✅ Correct - same folder sibling
import TodoListItem from './TodoListItem';

// ✅ Correct - anything outside current folder uses alias
import { useToggleTodoMutation } from '@/screens/todos/hooks';
import { Button } from '@/components/atoms/button';
import { ROUTES } from '@/lib';

// ❌ Avoid - parent-relative imports
import { createTodo } from '../api';
import type { Todo } from '../../types';
```

**Rule:** Only use `./` for files in the same directory. Use `@/` for everything else — including `../` parent paths.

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
