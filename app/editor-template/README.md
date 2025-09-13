# QuizYG Visual Editor

A React-based visual quiz layout editor built with Shopify Polaris components.

## Component Structure

### Main Components

- **`QuizEditor.tsx`** - Main container component that renders the entire editor
- **`EditorLayout.tsx`** - Layout wrapper that handles the two-column structure
- **`Sidebar.tsx`** - Left sidebar for editing container properties
- **`Canvas.tsx`** - Right canvas area for visual quiz layout

### Layout Structure

The editor uses a two-column layout:

- **Left Sidebar (350px fixed width)**

  - White background
  - Right border
  - Properties panel for editing selected containers
  - Currently shows placeholder: "Select a container to edit properties"

- **Right Canvas (flexible width)**
  - Light gray background (#f6f6f7)
  - Empty state with "No containers yet" message
  - "Add Container" button
  - Relative positioning for future absolute-positioned containers

## Technical Details

- **Framework**: React with TypeScript
- **UI Components**: Shopify Polaris
- **Styling**: SCSS modules
- **Responsive**: Mobile-first design with breakpoint at 768px
- **Path Mapping**: Uses `~/*` alias for clean imports from `app/*`

## Usage

The editor is accessible via the `/app/editor` route and integrates with the main Quizyg app navigation.

## Future Features

- Drag and drop container creation
- Container property editing
- Quiz flow visualization
- Export/import functionality
- Real-time collaboration

## Development

All components are located in the `app/editor/` directory with corresponding SCSS modules for styling.
