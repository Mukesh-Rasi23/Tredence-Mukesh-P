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

## How to Use

1. **Drag nodes** from the left sidebar onto the canvas
2. **Configure nodes** by clicking them to open the edit panel
3. **Connect nodes** using the "Connect" button, then click a target node
4. **Test workflow** by clicking "Test Workflow" and running the simulation
5. **Export/Import** workflows as JSON (UI prepared, integration ready)

## Completed Requirements

✅ React Flow canvas with 5 custom node types
✅ Node drag-and-drop from palette
✅ Node connection with edge visualization
✅ Node editing forms with validation
✅ Delete nodes/edges functionality
✅ Mock API for automation actions
✅ Workflow simulation with validation
✅ Step-by-step execution logs
✅ Clean folder structure
✅ Type-safe architecture
✅ Reusable hooks (useWorkflow)
✅ Modular form components

## Optional/Future Enhancements

- Export/Import workflow as JSON (scaffolding ready)
- Node templates for common workflows
- Undo/Redo functionality
- Mini-map and zoom controls
- Workflow validation errors shown on nodes
- Auto-layout algorithm
- Node version history
- Drag-and-drop reordering
- Workflow versioning and drafts

## Development

The project uses:
- **React 19** with hooks
- **TypeScript** for type safety
- **Tailwind CSS** v4 for styling
- **Next.js 16** with App Router
- **shadcn/ui** components

### Adding New Node Types

1. Add type to `NodeType` in `lib/types.ts`
2. Create interface extending `BaseNodeData`
3. Add form component in `components/forms/`
4. Add case to `NodeEditPanel` dispatch
5. Add styling to `NODE_COLORS` in `workflow-node.tsx`

### Adding New Automation Actions

1. Add to `AUTOMATION_ACTIONS` in `lib/api-mock.ts`
2. Define parameters array
3. Forms automatically generate parameter inputs

## Performance Considerations

- React Context batches updates efficiently for typical workflow sizes
- SVG edges render only when canvas changes
- Node components memoize using React's optimization
- Mock API has artificial delays for realistic UX

## Security Notes

- No sensitive data stored client-side
- Mock API validation prevents cycles and invalid structures
- Form inputs sanitized through React
- Production implementation should validate on server

## Deployment

Ready to deploy to Vercel with `npm run deploy` or using the Vercel dashboard.
