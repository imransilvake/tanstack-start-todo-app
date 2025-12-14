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

### Barrel Exports

Each directory uses `index.ts` for clean imports:

```ts
// ✅ Clean import
import { todoSchema } from '@/screens/todos/lib';

// ❌ Avoid deep imports
import { todoSchema } from '@/screens/todos/lib/validation';
```
