# Tanstack Start Todos

A full-stack todo application built with TanStack Start, TanStack Query, and Drizzle ORM.

## Code Style Patterns

### Directory Structure

```
src/
├── lib/                  # App-wide utilities, constants, helpers
├── components/
│   ├── atoms/            # Reusable UI primitives (Button, Table, etc.)
│   └── layout/           # Layout components (Header, NotFound)
├── db/                   # Database schema and connection
├── theme/                # Theme provider and utilities
├── screens/              # Feature modules
│   └── [feature]/
│       ├── api/          # Server functions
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

### Imports: Avoid Barrel Files

Barrel files (`index.ts` that re-export modules) cause performance issues:

- **Circular dependencies** — files importing from their own barrel create cycles
- **Bundle bloat** — importing one item loads the entire module graph
- **Slow builds** — Atlassian saw 75% faster builds after removing barrels
- **Tree-shaking issues** — bundlers struggle to eliminate unused code

```ts
// ✅ Direct imports (preferred)
import { Button } from '@/components/atoms/Button';
import { todoSchema } from '@/screens/todos/lib/validation';

// ❌ Barrel imports (avoid)
import { Button, Badge } from '@/components/atoms';
import { todoSchema } from '@/screens/todos/lib';
```

### Import Conventions

Use **path aliases (`@/`)** for all imports, except for **same-folder siblings** which use relative (`./`).

| Import Target  | Style         | Example                                                              |
| -------------- | ------------- | -------------------------------------------------------------------- |
| Same folder    | Relative `./` | `import TodoListItem from './TodoListItem';`                         |
| Parent folder  | Alias `@/`    | `import { createTodo } from '@/screens/todos/api/server-functions';` |
| Other features | Alias `@/`    | `import TodosList from '@/screens/todos/components/TodosList';`      |
| Shared code    | Alias `@/`    | `import { ROUTES } from '@/lib/routes';`                             |

```ts
// ✅ Correct - same folder sibling
import TodoListItem from './TodoListItem';

// ✅ Correct - anything outside current folder uses alias
import { useToggleTodoMutation } from '@/screens/todos/hooks/useToggleTodoMutation';
import { Button } from '@/components/atoms/Button';
import { ROUTES } from '@/lib/routes';

// ❌ Avoid - parent-relative imports
import { createTodo } from '../api/server-functions';
import type { Todo } from '../../types';
```

**Rule:** Only use `./` for files in the same directory. Use `@/` for everything else — including `../` parent paths.

### File Naming Conventions

| File Type          | Case                        | Example                            |
| ------------------ | --------------------------- | ---------------------------------- |
| React components   | PascalCase                  | `TodoListItem.tsx`, `Button.tsx`   |
| Hooks              | camelCase with `use` prefix | `useToggleTodoMutation.ts`         |
| Utilities          | kebab-case or camelCase     | `query-keys.ts`, `utils.ts`        |
| Constants          | kebab-case or camelCase     | `constants.ts`                     |
| Types (standalone) | kebab-case                  | `index.ts` in `types/` folder      |
| Test files         | Match source + suffix       | `Button.test.tsx`, `utils.spec.ts` |

```
src/
├── components/
│   └── atoms/
│       ├── Button.tsx        ✅ PascalCase (component)
│       ├── Table.tsx         ✅ PascalCase (component)
│       └── Checkbox.tsx      ✅ PascalCase (component)
├── lib/
│   ├── constants.ts          ✅ lowercase (utility)
│   ├── utils.ts              ✅ lowercase (utility)
│   ├── query-keys.ts         ✅ kebab-case (utility)
│   └── validation.ts         ✅ lowercase (utility)
└── screens/todos/
    ├── components/
    │   ├── TodosList.tsx     ✅ PascalCase (component)
    │   └── TodoListItem.tsx  ✅ PascalCase (component)
    ├── hooks/
    │   └── useToggleTodoMutation.ts  ✅ camelCase with use prefix
    └── api/
        └── server-functions.ts       ✅ kebab-case (utility)
```

**Rule:** If it renders JSX → PascalCase. If it's a utility/config → lowercase or kebab-case.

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

- Don't use `any` type
- Don't create barrel files (index.ts re-exports)
- Don't use parent-relative imports (`../`)
- Don't put business logic in components
- Don't use inline styles
- Don't add redundant runtime type checks when TypeScript guarantees types
- Don't use `Array<T>` syntax (use `T[]`)
