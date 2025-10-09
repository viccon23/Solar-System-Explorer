# Agent Workflow: Implement

**Objective:** To write the code and associated tests for an approved task.

**Instructions:**

1.  **Select an Approved Task:** Choose a task from the approved task list that has no outstanding dependencies.

2.  **Understand the Task:** Thoroughly read the `task.md` file, including the description, acceptance criteria, and test plan.

3.  **Implementation Approach:**
    *   **For pure utility functions:** Use TDD - write tests first, then implement
    *   **For 3D/visual components:** Implement code first, then create tests
    *   **Rationale:** 3D components require visual verification and iterative adjustment, making strict TDD impractical
    
4.  **Implement the Code:**
    *   Write the necessary code to fulfill the task's requirements
    *   Adhere to the project's coding standards and conventions
    *   Focus on writing clean, modular, and well-documented code
    *   Add JSDoc comments for exported functions and complex logic

5.  **Test Development (prioritized):**
    *   **High Priority:** Unit tests for pure functions (orbital mechanics, data transformations)
    *   **Medium Priority:** Integration tests for component interactions
    *   **Lower Priority (Manual):** Visual/interactive tests (3D rendering, camera controls)
    *   Create test files following naming convention: `ComponentName.test.tsx`

6.  **Validation:**
    *   Run the development server and visually verify functionality
    *   Execute automated tests if created: `npm test`
    *   Ensure no console errors or warnings
    *   Check that changes don't break existing functionality

7.  **User Verification Points:**
    *   After completing a logical group of tasks, ask user to verify
    *   Document any user-requested adjustments
    *   Iterate based on feedback before moving to next task group

8.  **Commit Changes:**
    *   Commit with descriptive message following format: `feat: Brief description`
    *   Include details of what was implemented and why
    *   Reference task number if applicable
