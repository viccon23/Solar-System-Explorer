# Project Architecture Document (PAD.md)
# Project: [Project Name - e.g., "SimpleTodo"]

**Version:** [e.g., 1.0]
**Last Updated:** [YYYY-MM-DD]
**Status:** [DRAFT | UNDER REVIEW | ACTIVE]

## 1. Overview

### 1.1. Purpose of This Document
This document is the single source of truth for all architectural principles, technology choices, and structural patterns for the [Project Name] application. It is a living document that evolves with the project.

**AGENT INSTRUCTION (PLAN/DESIGN):** Before implementing any new feature, you must first verify that the required patterns, libraries, and data models are defined in this document. If they are not, your first task is to propose an update to this PAD and await human approval.

### 1.2. Project Goals
- **Business Goal:** [Describe the primary business objective, e.g., "To provide a simple, intuitive platform for users to manage daily tasks."]
- **Technical Goal:** [Describe the primary technical objective, e.g., "To build a fast, responsive, and easily maintainable single-page application."]

## 2. Architectural Principles
_These principles are the guiding philosophy for all technical decisions._

- **Principle 1:** [e.g., **Clarity over Cleverness.** Code should be straightforward and easy for another developer to understand.]
- **Principle 2:** [e.g., **Modularity.** Features and components should be self-contained and reusable.]
- **Principle 3:** [e.g., **Testability.** All logic must be structured in a way that is easily unit-testable.]

**AGENT INSTRUCTION (VERIFY):** Your code quality evaluation rubric must check if the implemented code adheres to these principles.

## 3. Technology Stack
_This is the exclusive list of approved technologies._

**AGENT INSTRUCTION (PLAN/DESIGN):** To add a new library, you must first update this table and provide a clear "Reason for Choice." The change must be approved before the library can be used in any implementation.

| Category | Technology | Version | Reason for Choice |
| :--- | :--- | :--- | :--- |
| **Language** | TypeScript | `~5.x` | Enforces type safety, improving code quality. |
| **Framework** | React | `~18.x` | Industry standard for building component-based UIs. |
| **State Management**| [e.g., Zustand] | `~4.x` | [e.g., Simple, unopinionated global state management.] |
| **Styling** | [e.g., CSS Modules]| N/A | [e.g., Scopes styles locally to components, preventing conflicts.] |
| **Testing** | [e.g., Vitest] | `~1.x` | [e.g., Fast, modern testing framework compatible with Vite.] |
| **Build Tool** | Vite | `~5.x` | Provides an extremely fast development server and build process. |

## 4. Codebase Organization
_All files must be placed according to this directory structure._

/src
├── /components # "Dumb," reusable UI components (e.g., Button, Input)
├── /features # "Smart" components that compose a feature (e.g., TodoList)
├── /store # Global state management logic
├── /types # Shared TypeScript interfaces and types
│ └── index.ts
└── /utils # Pure, reusable utility functions

## 5. Core Data Models & Types
_This is the single source of truth for the application's data structures. All new shared types must be added here._

**File Location:** `/src/types/index.ts`

```typescript
// Define shared types and interfaces here.
// Example:
export interface Todo {
  id: string;
  text: string;
  isCompleted: boolean;
}

// Example for another feature:
// export interface User {
//   id: string;
//   name: string;
//   email: string;
// }
```

## 6. Module Interfaces & Communication Rules
_These rules define how different parts of the application interact._

1.  **Component Responsibility:**
    - Components in `/components` are presentation-only. They receive all data and functions as props. They MUST NOT connect to the global state store directly.
    - Components in `/features` orchestrate business logic. They MAY connect to the global state store and pass data down to the presentational components.

2.  **State Management:**
    - All global application state (e.g., the list of todos, the current user) MUST be managed in the `/store` directory.
    - Components should select the smallest possible piece of state they need to minimize re-renders.

**AGENT INSTRUCTION (IMPLEMENT):** You must strictly follow these communication rules. Any code that violates these patterns (e.g., a "dumb" component importing from the store) will be rejected during the verification stage.

## 7. Architectural Decision Log (ADR)
_A log of significant changes to this document is maintained in the `/docs/adr/` directory to track the project's evolution._

**AGENT INSTRUCTION (PLAN/DESIGN):** When proposing a significant change to this PAD (e.g., changing a core library), you must generate a new ADR file summarizing the change and its justification.
