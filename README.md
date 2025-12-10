# HR Workflow Designer

> A modern, production-ready visual workflow designer for HR processes. Build, configure, and test complex HR workflows with an intuitive drag-and-drop interface.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev/)
[![Next.js](https://img.shields.io/badge/Next.js-16-black)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4)](https://tailwindcss.com/)

## Overview

An enterprise-grade HR workflow designer built with modern web technologies. Allows teams to visually design, configure, and test HR workflows with 5 different node types, dynamic form generation, and real-time workflow simulation.

### Key Features

- 🎨 **Visual Canvas**: Intuitive drag-and-drop workflow builder with SVG-based edge rendering
- 🔧 **5 Node Types**: Start, Task, Approval, Automated Step, and End nodes
- 📋 **Dynamic Forms**: Context-aware configuration panels for each node type
- ⚡ **Mock API**: Built-in API layer for workflow simulation and validation
- 🧪 **Testing Sandbox**: Step-by-step execution logs and workflow validation
- 🛡️ **Type-Safe**: Full TypeScript support with comprehensive type definitions
- 🎭 **Enterprise UI**: Dark-themed, professional interface with responsive design

## Architecture

### File Structure

\`\`\`
├── app/
│   ├── page.tsx                 # Main entry point
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Theme and design tokens
├── lib/
│   ├── types.ts                 # TypeScript interfaces for all entities
│   ├── api-mock.ts              # Mock API layer with automation actions
│   └── workflow-context.tsx     # React Context for workflow state management
├── components/
│   ├── workflow-designer.tsx    # Main component wrapper
│   ├── canvas-header.tsx        # Header with controls
│   ├── node-palette.tsx         # Draggable node types sidebar
│   ├── workflow-canvas.tsx      # Main canvas with SVG edge rendering
│   ├── workflow-node.tsx        # Individual node component
│   ├── node-edit-panel.tsx      # Node editor dispatch
│   ├── test-sandbox.tsx         # Workflow testing panel
│   └── forms/                   # Node-specific configuration forms
│       ├── start-node-form.tsx
│       ├── task-node-form.tsx
│       ├── approval-node-form.tsx
│       ├── automated-node-form.tsx
│       └── end-node-form.tsx
\`\`\`

### Key Architectural Decisions

1. **Context-Based State Management**: Uses React Context instead of external state libraries for lightweight, scoped state management suitable for a single-feature application.

2. **Type-First Design**: Comprehensive TypeScript interfaces ensure type safety across forms, canvas logic, and API interactions.

3. **Mock API Layer**: Abstracts automation actions and workflow simulation, making it easy to replace with real API calls later.

4. **Component Composition**: Forms are separated by node type, making it trivial to add new node types with custom configuration.

5. **Canvas Rendering**: Uses HTML positioning and SVG for edges, providing better performance than canvas-based solutions for workflow diagrams.

6. **Form Abstraction**: Dynamic forms handle custom fields, metadata, and parameters without duplication.

## Node Types

### 1. Start Node
- **Purpose**: Workflow entry point
- **Fields**: 
  - Title (required)
  - Metadata (optional key-value pairs)
- **Constraints**: Must be the first node in any workflow
- **Configuration**: None required beyond title

### 2. Task Node
- **Purpose**: Human task assignment
- **Fields**: 
  - Title (required)
  - Description (required)
  - Assignee (required email)
  - Due Date (optional)
  - Custom Fields (dynamic key-value pairs)
- **Use Cases**: Document collection, approvals, manual verification, information gathering

### 3. Approval Node
- **Purpose**: Manager or HR approval step
- **Fields**: 
  - Title (required)
  - Approver Role (Manager, HRBP, Director, CEO, Finance)
  - Auto-Approve Threshold (percentage)
- **Use Cases**: Leave approvals, policy exceptions, budget approvals, compliance reviews

### 4. Automated Step Node
- **Purpose**: System-triggered actions
- **Fields**: 
  - Title (required)
  - Action Type (from available automations)
  - Dynamic Parameters (based on selected action)
- **Available Automation Actions**:
  - **Send Email**: Send notifications to recipients
  - **Generate Document**: Create PDFs or documents from templates
  - **Create User Account**: Provision new user accounts
  - **Schedule Meeting**: Automatically schedule meetings
  - **Sync to External System**: Integrate with third-party systems

### 5. End Node
- **Purpose**: Workflow completion and summary
- **Fields**: 
  - Title (required)
  - End Message (required)
  - Include Summary (boolean toggle)
- **Output**: Completion message and optional workflow execution summary

## Mock API

The application includes a lightweight mock API layer:

### GET /automations
Returns available automation actions:
\`\`\`json
[
  {
    "id": "send_email",
    "label": "Send Email",
    "params": ["to", "subject", "template"]
  },
  ...
]
\`\`\`

### POST /simulate
Accepts a workflow and returns step-by-step execution:
\`\`\`typescript
// Input: Workflow object
// Output: SimulationResult with steps and validation errors
\`\`\`

**Validation Checks**:
- Workflow must have Start and End nodes
- Detects cycles using DFS
- Validates start node has no incoming edges
- Validates node connections

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- Basic knowledge of React and TypeScript

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hr-workflow-designer
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Run the development server**
   ```bash
   pnpm dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Quick Start

1. **Drag nodes** from the left sidebar onto the canvas
2. **Configure nodes** by clicking them to open the edit panel
3. **Connect nodes** using the "Connect" button, then click a target node
4. **Test workflow** by clicking "Test Workflow" and running the simulation
5. **Export/Import** workflows as JSON (UI prepared, integration ready)

## Available Scripts

```bash
# Development server with hot reload
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start

# Run TypeScript type checking
pnpm type-check

# Lint code
pnpm lint
```

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19 | UI framework with hooks |
| Next.js | 16 | Server framework with App Router |
| TypeScript | 5.0+ | Type safety and developer experience |
| Tailwind CSS | 4 | Utility-first styling |
| shadcn/ui | Latest | Pre-built accessible components |

## Project Structure

```
src/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout wrapper
│   ├── page.tsx                 # Main page component
│   └── globals.css              # Global styles and theme
├── components/                   # React components
│   ├── workflow-designer.tsx    # Main wrapper component
│   ├── workflow-canvas.tsx      # SVG-based canvas with nodes
│   ├── workflow-node.tsx        # Individual node component
│   ├── node-palette.tsx         # Draggable node types sidebar
│   ├── node-edit-panel.tsx      # Node configuration dispatcher
│   ├── canvas-header.tsx        # Canvas controls and actions
│   ├── test-sandbox.tsx         # Workflow testing panel
│   ├── theme-provider.tsx       # Theme context setup
│   ├── forms/                   # Node-specific forms
│   │   ├── start-node-form.tsx
│   │   ├── task-node-form.tsx
│   │   ├── approval-node-form.tsx
│   │   ├── automated-node-form.tsx
│   │   └── end-node-form.tsx
│   └── ui/                      # shadcn/ui components
├── lib/                          # Utilities and context
│   ├── types.ts                 # TypeScript definitions
│   ├── api-mock.ts              # Mock API and validation
│   ├── workflow-context.tsx     # React Context for state
│   └── utils.ts                 # Helper functions
└── hooks/                        # Custom React hooks
    ├── use-toast.ts
    └── use-mobile.ts
```

## Development Guide

### Adding New Node Types

1. **Define the type** in `lib/types.ts`:
   ```typescript
   interface CustomNodeData extends BaseNodeData {
     customField: string;
     // ...
   }
   ```

2. **Create the form** in `components/forms/custom-node-form.tsx`

3. **Add dispatch case** in `node-edit-panel.tsx`

4. **Add styling** to `NODE_COLORS` in `workflow-node.tsx`

### Adding New Automation Actions

1. Add to `AUTOMATION_ACTIONS` in `lib/api-mock.ts`
2. Define parameters array
3. Forms automatically generate parameter inputs

### Code Style Guidelines

- Use TypeScript strict mode
- Create functional components with hooks
- Memoize components with `React.memo` where appropriate
- Keep components under 300 lines
- Extract complex logic to custom hooks
- Use Tailwind CSS utility classes for styling

## Performance Optimizations

- **React Context**: Batches updates efficiently for typical workflow sizes
- **SVG Rendering**: Edges render only when canvas changes
- **Component Memoization**: React's optimization prevents unnecessary re-renders
- **Mock API**: Artificial delays simulate realistic network behavior
- **Lazy Loading**: Components load on demand

## Security Considerations

- **No Client-Side Secrets**: No sensitive data stored locally
- **Validation**: Mock API prevents cycles and invalid structures
- **Input Sanitization**: React automatically escapes user inputs
- **CORS Ready**: Structure supports secure server-side validation

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Connect your repository to Vercel dashboard
# or use the CLI:
pnpm install -g vercel
vercel
```

### Deploy to Other Platforms

The project is configured for any Node.js 18+ hosting:

```bash
pnpm build
pnpm start
```

### Environment Variables

No environment variables required for the development version. For production:

```env
# Add your API endpoints here
NEXT_PUBLIC_API_URL=https://your-api.com
```

## Roadmap & Future Enhancements

### Completed Features ✅
- React Flow canvas with 5 custom node types
- Drag-and-drop node palette
- Node connection with SVG edge visualization
- Dynamic node configuration forms with validation
- Delete nodes/edges functionality
- Mock API for automation actions
- Workflow simulation with validation
- Step-by-step execution logs
- Type-safe architecture
- Responsive, dark-themed UI

### Planned Features 📋
- Export/Import workflows as JSON
- Node templates for common processes
- Undo/Redo functionality
- Canvas mini-map and zoom controls
- Real-time validation error display
- Auto-layout algorithms
- Workflow versioning and drafts
- Collaboration features (soon)

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Create a feature branch (`git checkout -b feature/amazing-feature`)
2. Commit your changes (`git commit -m 'Add amazing feature'`)
3. Push to the branch (`git push origin feature/amazing-feature`)
4. Open a Pull Request

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
pnpm dev -- -p 3001
```

### Dependencies Not Installing

```bash
# Clear pnpm cache
pnpm store prune

# Reinstall dependencies
pnpm install
```

### TypeScript Errors

```bash
# Rebuild type definitions
pnpm type-check
```

## License

MIT License - feel free to use this project for personal and commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the development team.
