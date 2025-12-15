export const defaultNS = 'common';
export const fallbackLng = 'en';

export const resources = {
	en: {
		common: {
			app_title: 'TanStack Todos',
			app_description: 'A full-stack todo application built with TanStack Start, React, and TypeScript',
			nav_home: 'Home',
			nav_todos: 'Todos',
			todos_title: 'My Todos',
			todos_empty_title: 'No todos yet',
			todos_empty_description: 'Create your first todo to get started',
			todo_add: 'Add Todo',
			todo_edit: 'Edit Todo',
			todo_save: 'Save',
			todo_cancel: 'Cancel',
			todo_delete: 'Delete',
			todo_title_label: 'Title',
			todo_title_placeholder: 'Enter todo title',
			todo_description_label: 'Description',
			todo_description_placeholder: 'Enter todo description (optional)',
			todo_created: 'Created {{date}}',
			loading: 'Loading...',
			error_generic: 'Something went wrong',
			error_not_found: 'Page not found',
			error_retry: 'Try again'
		}
	},
	de: {
		common: {
			app_title: 'TanStack Aufgaben',
			app_description: 'Eine Full-Stack-Aufgabenanwendung mit TanStack Start, React und TypeScript',
			nav_home: 'Startseite',
			nav_todos: 'Aufgaben',
			todos_title: 'Meine Aufgaben',
			todos_empty_title: 'Noch keine Aufgaben',
			todos_empty_description: 'Erstelle deine erste Aufgabe, um loszulegen',
			todo_add: 'Aufgabe hinzufügen',
			todo_edit: 'Aufgabe bearbeiten',
			todo_save: 'Speichern',
			todo_cancel: 'Abbrechen',
			todo_delete: 'Löschen',
			todo_title_label: 'Titel',
			todo_title_placeholder: 'Aufgabentitel eingeben',
			todo_description_label: 'Beschreibung',
			todo_description_placeholder: 'Beschreibung eingeben (optional)',
			todo_created: 'Erstellt am {{date}}',
			loading: 'Laden...',
			error_generic: 'Etwas ist schiefgelaufen',
			error_not_found: 'Seite nicht gefunden',
			error_retry: 'Erneut versuchen'
		}
	}
} as const;
