# Storage Module

Centralized storage management for the Quizyg application.

## Overview

This module provides organized access to all storage-related functionality, replacing scattered storage functions across the codebase.

## Structure

```
storage/
├── index.ts              # Main exports
├── screen-manager.ts     # Screen management operations
├── quiz-manager.ts       # Quiz management operations
├── template-manager.ts   # Template management operations
└── README.md            # This file
```

## Modules

### ScreenManager

Centralized screen management with a clean, consistent API.

**Key Functions:**

- `saveScreen()` - Save screen data to quiz
- `loadScreen()` - Load screen data from quiz
- `updateScreen()` - Update specific screen properties
- `navigateToScreen()` - Handle screen navigation
- `nextScreen()` / `previousScreen()` - Navigation helpers
- `copyLayout()` - Copy layout between screens
- `createScreen()` - Create new screens
- `getAllScreens()` / `deleteScreen()` - Management functions

**Usage:**

```typescript
import { ScreenManager } from '@/storage';

// Save screen data
ScreenManager.saveScreen(quizId, screenIndex, {
  containers: [...],
  assignments: [...],
  styles: {...}
});

// Navigate between screens
ScreenManager.navigateToScreen(quizId, fromIndex, toIndex, currentData);
```

### QuizManager

High-level quiz management with screen integration.

**Key Functions:**

- `createQuiz()` - Create new quiz with screens
- `getQuiz()` / `getAllQuizzes()` - Quiz retrieval
- `updateQuiz()` - Update quiz metadata
- `deleteQuiz()` - Delete quiz and screens
- `duplicateQuiz()` - Duplicate quiz with all screens
- `getQuizStats()` - Get quiz statistics

**Usage:**

```typescript
import { QuizManager } from '@/storage';

// Create quiz with multiple screens
const quizId = QuizManager.createQuiz('My Quiz', 'Brand', 'Description', 3);

// Get quiz statistics
const stats = QuizManager.getQuizStats(quizId);
```

### TemplateManager

Template management with quiz integration.

**Key Functions:**

- `createTemplateFromQuiz()` - Create template from quiz
- `applyTemplateToQuiz()` - Apply template to quiz
- `getTemplate()` / `getAllTemplates()` - Template retrieval
- `deleteTemplate()` - Delete template
- `duplicateTemplate()` - Duplicate template
- `getTemplateStats()` - Get template statistics

**Usage:**

```typescript
import { TemplateManager } from '@/storage';

// Create template from quiz
const templateId = TemplateManager.createTemplateFromQuiz(quizId, 'My Template');

// Apply template to quiz
TemplateManager.applyTemplateToQuiz(templateId, quizId, true);
```

### Re-exported Utilities

The module also re-exports existing storage utilities for convenience:

- `localStorage.utils` - Quiz and JSON data management
- `screenTemplateStorage.utils` - Multi-screen template management
- `templateStorage.utils` - Template management

## Benefits

1. **Single Source of Truth** - All storage operations in one place
2. **Consistent API** - Unified interface across all storage functions
3. **Better Organization** - Logical grouping of related functionality
4. **Easy Maintenance** - Update one function, affects everywhere
5. **Type Safety** - Proper TypeScript types throughout

## Migration

Replace scattered storage function calls with ScreenManager:

```typescript
// Before
import { saveScreenToQuiz } from '@/utils/localStorage.utils';
import { updateScreenData } from '@/utils/screen-manager.utils';

// After
import { ScreenManager } from '@/storage';
```
