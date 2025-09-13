---
description:
globs:
alwaysApply: true
---

📁 editor-template/
│
├── 📁 core/ # Core Editor Engine
│ ├── components/
│ │ ├── EditorLayout.tsx # Main editor wrapper
│ │ ├── Canvas.tsx # Canvas/workspace component
│ │ ├── Sidebar.tsx # Main sidebar container
│ │ └── index.ts
│ ├── contexts/
│ │ ├── FieldAssignmentContext.tsx # Field-container assignments
│ │ ├── EditorStateContext.tsx # Editor state management
│ │ └── index.ts
│ ├── hooks/
│ │ ├── useDragAndDrop.ts # Drag & drop logic
│ │ ├── useEditorState.ts # Editor state hook
│ │ ├── useFieldAssignment.ts # Field assignment hook
│ │ └── index.ts
│ ├── types/
│ │ ├── core-editor.types.ts # Core editor interfaces
│ │ ├── canvas.types.ts # Canvas-specific types
│ │ └── index.ts
│ ├── constants/
│ │ ├── editor-core.constants.ts # Core editor constants
│ │ ├── canvas.constants.ts # Canvas constants
│ │ └── index.ts
│ ├── styles/
│ │ ├── EditorLayout.module.scss # Main layout styles
│ │ ├── Canvas.module.scss # Canvas styles
│ │ ├── Sidebar.module.scss # Sidebar styles
│ │ └── shared/
│ │ ├── BaseSidebar.module.scss # Shared sidebar styles
│ │ └── SidebarContent.module.scss # Sidebar content styles
│ ├── utils/
│ │ ├── editor.utils.ts # Editor utilities
│ │ ├── color-utils.ts # Color manipulation
│ │ ├── validation.utils.ts # Validation helpers
│ │ └── index.ts
│ └── index.ts
│
├── 📁 fields/ # Field Type Domains
│ │
│ ├── 📁 text/ # Text Display Fields
│ │ ├── components/
│ │ │ ├── TextRenderer.tsx # Text display component
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── TextStyler.tsx # Text styling controls
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── text-field.types.ts # Text field interfaces
│ │ │ └── index.ts
│ │ ├── styles/
│ │ │ └── TextRenderer.module.scss # Text display styles
│ │ ├── constants/
│ │ │ └── text-field.constants.ts # Text field constants
│ │ └── index.ts
│ │
│ ├── 📁 input/ # Basic Input Fields
│ │ ├── components/
│ │ │ ├── InputRenderer.tsx # Basic input component
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── InputStyler.tsx # Input styling controls
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── input-field.types.ts # Input field interfaces
│ │ │ └── index.ts
│ │ ├── styles/
│ │ │ └── InputRenderer.module.scss # Input field styles
│ │ ├── constants/
│ │ │ └── input-field.constants.ts # Input field constants
│ │ └── index.ts
│ │
│ ├── 📁 questions/ # Interactive Question Fields
│ │ ├── components/
│ │ │ ├── UniversalQuestionRenderer.tsx # Handles TEXT, NUMBER, EMAIL, PHONE
│ │ │ ├── TextQuestionRenderer.tsx # Backward compatibility alias
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── QuestionStyler.tsx # Main question styler
│ │ │ ├── QuestionTextStyler.tsx # Question text styling
│ │ │ ├── QuestionInputStyler.tsx # Input field styling
│ │ │ ├── QuestionBlockStyler.tsx # Container styling
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── question-field.types.ts # Question interfaces
│ │ │ └── index.ts
│ │ ├── styles/
│ │ │ └── QuestionRenderer.module.scss # Question field styles
│ │ ├── constants/
│ │ │ └── question-field.constants.ts # Question constants
│ │ └── index.ts
│ │
│ ├── 📁 button/ # Button Fields
│ │ ├── components/
│ │ │ ├── ButtonRenderer.tsx # Button display component
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── ButtonStyler.tsx # Button styling controls
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── button-field.types.ts # Button interfaces
│ │ │ └── index.ts
│ │ ├── styles/
│ │ │ └── ButtonRenderer.module.scss # Button styles
│ │ ├── constants/
│ │ │ └── button-field.constants.ts # Button constants
│ │ └── index.ts
│ │
│ ├── 📁 progress/ # Progress Indicator Fields
│ │ ├── components/
│ │ │ ├── ProgressBarRenderer.tsx # Progress bar component
│ │ │ ├── ProgressPercentageRenderer.tsx # Percentage display
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── ProgressBarStyler.tsx # Progress bar styling
│ │ │ ├── ProgressPercentageStyler.tsx # Percentage styling
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── progress-field.types.ts # Progress interfaces
│ │ │ └── index.ts
│ │ ├── styles/
│ │ │ └── ProgressRenderer.module.scss # Progress styles
│ │ ├── constants/
│ │ │ └── progress-field.constants.ts # Progress constants
│ │ └── index.ts
│ │
│ ├── 📁 media/ # Media/Image Fields
│ │ ├── components/
│ │ │ ├── MediaRenderer.tsx # Media display component
│ │ │ ├── MediaEditor.tsx # Media upload/edit
│ │ │ ├── MediaUploader.tsx # File upload component
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── MediaStyler.tsx # Media styling controls
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── media-field.types.ts # Media interfaces
│ │ │ └── index.ts
│ │ ├── styles/
│ │ │ └── MediaRenderer.module.scss # Media styles
│ │ ├── constants/
│ │ │ └── media-field.constants.ts # Media constants
│ │ └── index.ts
│ │
│ ├── 📁 choices/ # Choice-Based Fields
│ │ ├── image-choice/
│ │ │ ├── components/
│ │ │ │ ├── ImageChoiceRenderer.tsx # Image choice component
│ │ │ │ ├── ImageOptionItem.tsx # Individual image option
│ │ │ │ └── index.ts
│ │ │ ├── styling/
│ │ │ │ ├── ImageChoiceStyler.tsx # Image choice styling
│ │ │ │ ├── ImageChoiceQuestionStyler.tsx # Question text styling
│ │ │ │ ├── ImageChoiceOptionsStyler.tsx # Image options styling
│ │ │ │ ├── ImageChoiceLayoutStyler.tsx # Layout styling
│ │ │ │ └── index.ts
│ │ │ ├── types/
│ │ │ │ ├── image-choice.types.ts # Image choice interfaces
│ │ │ │ └── index.ts
│ │ │ ├── styles/
│ │ │ │ └── ImageChoiceRenderer.module.scss # Image choice styles
│ │ │ ├── constants/
│ │ │ │ └── image-choice.constants.ts # Image choice constants
│ │ │ └── index.ts
│ │ ├── text-choice/ # Future: Text-based choices
│ │ │ ├── components/
│ │ │ ├── styling/
│ │ │ ├── types/
│ │ │ ├── styles/
│ │ │ └── constants/
│ │ ├── shared/ # Shared choice utilities
│ │ │ ├── components/
│ │ │ │ ├── BaseChoiceRenderer.tsx # Base choice logic
│ │ │ │ └── index.ts
│ │ │ ├── styling/
│ │ │ │ ├── BaseChoiceStyler.tsx # Base choice styling
│ │ │ │ └── index.ts
│ │ │ ├── types/
│ │ │ │ ├── choice-base.types.ts # Common choice interfaces
│ │ │ │ └── index.ts
│ │ │ └── utils/
│ │ │ ├── choice.utils.ts # Choice utilities
│ │ │ └── index.ts
│ │ └── index.ts
│ │
│ ├── 📁 rich/ # Future: Rich Content Fields
│ │ ├── rich-text/ # Future: Rich text editor
│ │ ├── video/ # Future: Video fields
│ │ ├── audio/ # Future: Audio fields
│ │ └── index.ts
│ │
│ ├── 📁 interactive/ # Future: Interactive Fields
│ │ ├── slider/ # Future: Slider inputs
│ │ ├── rating/ # Future: Star ratings
│ │ ├── date-picker/ # Future: Date selection
│ │ └── index.ts
│ │
│ ├── 📁 shared/ # Shared Field Utilities
│ │ ├── components/
│ │ │ ├── BaseRenderer.tsx # Base renderer logic
│ │ │ ├── FieldWrapper.tsx # Common field wrapper
│ │ │ └── index.ts
│ │ ├── styling/
│ │ │ ├── BaseStyler.tsx # Base styler logic
│ │ │ ├── StyleSection.tsx # Reusable style sections
│ │ │ ├── shared-styling-constants.ts # Common styling constants
│ │ │ └── index.ts
│ │ ├── types/
│ │ │ ├── base-field.types.ts # Common field interfaces
│ │ │ ├── field-registry.types.ts # Registry type definitions
│ │ │ └── index.ts
│ │ ├── constants/
│ │ │ ├── field-common.constants.ts # Shared field constants
│ │ │ └── index.ts
│ │ ├── utils/
│ │ │ ├── field-detection.utils.ts # Field type detection
│ │ │ ├── field-validation.utils.ts # Field validation
│ │ │ └── index.ts
│ │ └── index.ts
│ │
│ └── index.ts # All field exports
│
├── 📁 layout/ # Layout & Container System
│ ├── components/
│ │ ├── Container.tsx # Base container component
│ │ ├── DroppableContainer.tsx # Drag-drop container
│ │ ├── StyleSidebar.tsx # Field styling sidebar
│ │ ├── ContextMenu.tsx # Right-click context menu
│ │ └── index.ts
│ ├── styles/
│ │ ├── Container.module.scss # Container styles
│ │ ├── DroppableContainer.module.scss # Drag-drop styles
│ │ ├── StyleSidebar.module.scss # Style sidebar styles
│ │ ├── ContextMenu.module.scss # Context menu styles
│ │ └── index.ts
│ ├── types/
│ │ ├── container.types.ts # Container interfaces
│ │ ├── layout.types.ts # Layout type definitions
│ │ └── index.ts
│ ├── constants/
│ │ ├── container.constants.ts # Container constants
│ │ ├── layout.constants.ts # Layout constants
│ │ └── index.ts
│ └── index.ts
│
├── 📁 registry/ # Field Type Registry System
│ ├── FieldRegistry.ts # Central field registry
│ ├── field-types.ts # All field type definitions
│ ├── field-detection.ts # Auto-detection logic
│ ├── field-factory.ts # Field creation factory
│ └── index.ts
│
├── 📁 theme/ # Theme Management System
│ ├── components/
│ │ ├── ThemeStyler.tsx # Theme styling controls
│ │ ├── ThemeSelector.tsx # Theme selection UI
│ │ └── index.ts
│ ├── types/
│ │ ├── theme.types.ts # Theme interfaces
│ │ └── index.ts
│ ├── constants/
│ │ ├── theme.constants.ts # Theme constants
│ │ ├── default-themes.ts # Default theme definitions
│ │ └── index.ts
│ ├── utils/
│ │ ├── theme.utils.ts # Theme utilities
│ │ ├── theme-validation.ts # Theme validation
│ │ └── index.ts
│ └── index.ts
│
├── 📁 utils/ # Global Utilities
│ ├── export/
│ │ ├── json-export.utils.ts # JSON export functionality
│ │ ├── css-export.utils.ts # CSS generation
│ │ └── html-export.utils.ts # HTML generation
│ ├── import/
│ │ ├── json-import.utils.ts # JSON import functionality
│ │ ├── validation.utils.ts # Data validation
│ │ └── migration.utils.ts # Data migration
│ ├── performance/
│ │ ├── debounce.utils.ts # Debouncing utilities
│ │ ├── memoization.utils.ts # Memoization helpers
│ │ └── index.ts
│ └── index.ts
│
├── 📁 constants/ # Global Constants
│ ├── editor-global.constants.ts # Global editor constants
│ ├── api.constants.ts # API endpoints
│ ├── validation.constants.ts # Validation rules
│ └── index.ts
│
├── 📁 types/ # Global Type Definitions
│ ├── editor-global.types.ts # Global editor interfaces
│ ├── api.types.ts # API interfaces
│ ├── export.types.ts # Export type definitions
│ └── index.ts
│
├── 📁 examples/ # Usage Examples & Documentation
│ ├── field-examples/
│ │ ├── text-field-example.tsx # Text field usage examples
│ │ ├── question-field-example.tsx # Question field examples
│ │ ├── image-choice-example.tsx # Image choice examples
│ │ └── index.ts
│ ├── styling-examples/
│ │ ├── theme-examples.tsx # Theme usage examples
│ │ ├── custom-styling-examples.tsx # Custom styling examples
│ │ └── index.ts
│ └── README.md # Examples documentation
│
├── 📄 index.ts # Main exports
├── 📄 README.md # Project documentation
└── 📄 CHANGELOG.md # Version history
