# React UI Components

A simple collection of reusable React UI components built with TypeScript and TailwindCSS.

## Features

### InputField Component
- Text input with label, placeholder, and helper text
- States: disabled, invalid, loading
- Variants: filled, outlined, ghost
- Sizes: small, medium, large
- Optional clear button and password toggle
- Light and dark theme support

### DataTable Component
- Display tabular data
- Column sorting
- Row selection
- Loading state
- Empty state handling

## Tech Stack

- React
- TypeScript
- TailwindCSS
- Vite
- Vitest
- Storybook

## Project Structure

```
src/
├── components/
│   ├── InputField.tsx       
│   ├── InputFieldDemo.tsx   
│   ├── DataTable.tsx        
│   └── DataTableDemo.tsx    
├── stories/
│   ├── InputField.stories.tsx
│   └── DataTable.stories.tsx
├── test/
│   └── components/
│       ├── InputField.test.tsx
│       └── DataTable.test.tsx
└── types/
    └── index.ts
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
# Start development server
npm run dev

# Start Storybook
npm run storybook
```

### Testing

```bash
npm test
```

### Build

```bash
npm run build
```

## Usage

### InputField

```tsx
<InputField
  label="Email"
  placeholder="Enter your email"
  value={email}
  onChange={handleChange}
  helperText="We'll never share your email"
/>
```

### DataTable

```tsx
<DataTable
  data={data}
  columns={columns}
  selectable={true}
  onRowSelect={handleRowSelection}
/>
```
```

## Deployment

### Storybook Deployment

To deploy the Storybook to Vercel:

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy Storybook:
   ```bash
   cd storybook-static
   vercel deploy
   ```

## Component Previews

### InputField Component

![InputField Basic](/path/to/input-basic.png)
*Basic InputField with label and helper text*

![InputField States](/path/to/input-states.png)
*Different states: disabled, invalid, and loading*

### DataTable Component

![DataTable Basic](/path/to/table-basic.png)
*DataTable with sortable columns*

![DataTable Selection](/path/to/table-selection.png)
*Row selection functionality*

---

Built with React, TypeScript, and TailwindCSS
# uzence-assignment
