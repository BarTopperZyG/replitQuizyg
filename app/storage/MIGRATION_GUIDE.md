# Storage Module Migration Guide

This guide helps you migrate from scattered storage functions to the new centralized storage module.

## Before vs After

### Before (Scattered Functions)

```typescript
// Multiple imports from different files
import { saveScreenToQuiz } from '@/utils/localStorage.utils';
import { updateScreenData } from '@/utils/screen-manager.utils';
import { createTemplate } from '@/utils/templateStorage.utils';
import { getQuizById } from '@/utils/localStorage.utils';

// Inconsistent function names and parameters
saveScreenToQuiz(quizId, screenTemplate);
updateScreenData(quizId, screenIndex, data);
createTemplate(templateData);
```

### After (Centralized Storage)

```typescript
// Single import from storage module
import { ScreenManager, QuizManager, TemplateManager } from '@/storage';

// Consistent API across all operations
ScreenManager.saveScreen(quizId, screenIndex, data);
ScreenManager.updateScreen(quizId, screenIndex, updates);
QuizManager.createQuiz(name, brand, description, totalScreens);
TemplateManager.createTemplateFromQuiz(quizId, templateName);
```

## Migration Steps

### 1. Update Imports

**Replace:**

```typescript
import { saveScreenToQuiz } from '@/utils/localStorage.utils';
import { updateScreenData } from '@/utils/screen-manager.utils';
```

**With:**

```typescript
import { ScreenManager } from '@/storage';
```

### 2. Update Function Calls

#### Screen Operations

```typescript
// Old
saveScreenToQuiz(quizId, screenTemplate);
updateScreenData(quizId, screenIndex, data);
loadScreenData(quizId, screenIndex);

// New
ScreenManager.saveScreen(quizId, screenIndex, data);
ScreenManager.updateScreen(quizId, screenIndex, updates);
ScreenManager.loadScreen(quizId, screenIndex);
```

#### Quiz Operations

```typescript
// Old
const quizId = createQuiz(name, brand, description);
const quiz = getQuizById(quizId);
deleteQuiz(quizId);

// New
const quizId = QuizManager.createQuiz(name, brand, description, totalScreens);
const quiz = QuizManager.getQuiz(quizId);
QuizManager.deleteQuiz(quizId);
```

#### Template Operations

```typescript
// Old
const templateId = createTemplate(templateData);
const template = getTemplateById(templateId);
applyTemplate(templateId, quizId);

// New
const templateId = TemplateManager.createTemplateFromQuiz(quizId, templateName);
const template = TemplateManager.getTemplate(templateId);
TemplateManager.applyTemplateToQuiz(templateId, quizId);
```

### 3. Update Context Files

**FieldAssignmentContext.tsx:**

```typescript
// Old
import { ScreenManager } from '../utils/screen-manager';

// New
import { ScreenManager } from '../../../storage';
```

### 4. Update Component Files

**Any component using storage functions:**

```typescript
// Old
import { getQuizById, saveQuiz } from '@/utils/localStorage.utils';

// New
import { QuizManager } from '@/storage';
// or
import { getQuizById, saveQuiz } from '@/storage';
```

## Benefits of Migration

1. **Single Source of Truth** - All storage operations in one place
2. **Consistent API** - Unified interface across all functions
3. **Better Organization** - Logical grouping of related functionality
4. **Easy Maintenance** - Update one function, affects everywhere
5. **Type Safety** - Proper TypeScript types throughout
6. **Better Testing** - Centralized functions are easier to test
7. **Reduced Duplication** - No more duplicate functions doing the same thing

## Common Patterns

### Screen Navigation

```typescript
// Navigate and save current screen
ScreenManager.navigateToScreen(quizId, currentIndex, targetIndex, currentData);
```

### Quiz Creation with Screens

```typescript
// Create quiz with multiple screens
const quizId = QuizManager.createQuiz('My Quiz', 'Brand', 'Description', 3);
```

### Template Management

```typescript
// Create template from quiz
const templateId = TemplateManager.createTemplateFromQuiz(quizId, 'My Template');

// Apply template to quiz
TemplateManager.applyTemplateToQuiz(templateId, quizId, true);
```

## Troubleshooting

### Import Errors

If you get import errors, make sure you're importing from the correct path:

```typescript
// Correct
import { ScreenManager } from '@/storage';

// Incorrect
import { ScreenManager } from '@/storage/screen-manager';
```

### Function Not Found

If a function doesn't exist in the new API, check the migration guide or the README.md for the correct function name.

### Type Errors

Make sure you're using the correct types from the storage module:

```typescript
import { ScreenManager, QuizManager, TemplateManager } from '@/storage';
import type { Quiz, ScreenTemplate } from '@/storage';
```
