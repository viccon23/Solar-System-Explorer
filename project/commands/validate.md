# Agent Workflow: Validate

**Objective:** To evaluate the implemented code for quality, correctness, and adherence to requirements.

**Instructions:**

1.  **Retrieve the Completed Feature Code:** Review all files modified/created during feature implementation.

2.  **Automated Checks:**
    *   **Run Unit Tests (if created):** Execute all unit tests and verify that they pass. Report any failures.
    *   **Run Integration Tests (if created):** Execute integration tests. Report any failures and provide logs.
    *   **Development Server Check:** Verify application runs without errors: `npm run dev`
    *   **Browser Console Check:** Confirm no console errors or warnings appear
    *   **Build Check:** Verify production build works: `npm run build`
    
    **Note:** For 3D/visual features, automated testing is limited. Prioritize human testing for visual validation.

3.  **Code Quality Rubric Assessment:**
    *   **Modularity:**
        *   **Excellent (5):** Code is highly modular, with clear separation of concerns. Components are small, focused, and easily reusable.
        *   **Good (4):** Code is mostly modular, but some components have multiple responsibilities.
        *   **Satisfactory (3):** Code has some modularity, but there are significant areas of tightly coupled code.
        *   **Needs Improvement (2):** Code is largely monolithic with poor separation of concerns.
        *   **Poor (1):** Code is a single, large block with no modularity.
        
    *   **Testability:**
        *   **Excellent (5):** Pure functions are unit tested. Dependencies are well-organized. Components are easily testable.
        *   **Good (4):** Most pure functions are testable. Some manual testing required for visual components.
        *   **Satisfactory (3):** Some testability, but heavy reliance on manual testing.
        *   **Needs Improvement (2):** Code is difficult to test due to hard-coded dependencies and side effects.
        *   **Poor (1):** Code is untestable. No separation between logic and rendering.
        
    *   **PAD Adherence:**
        *   **Excellent (5):** Strictly follows all PAD principles, technology stack, and architecture patterns.
        *   **Good (4):** Mostly follows PAD with minor deviations documented.
        *   **Satisfactory (3):** Follows PAD but with some undocumented deviations.
        *   **Needs Improvement (2):** Multiple violations of PAD principles.
        *   **Poor (1):** Does not follow PAD at all.
        
    *   **Documentation:**
        *   **Excellent (5):** Comprehensive JSDoc comments, clear variable names, well-documented complex logic.
        *   **Good (4):** Good documentation for most functions, some missing comments.
        *   **Satisfactory (3):** Basic documentation, self-documenting code.
        *   **Needs Improvement (2):** Minimal documentation, unclear naming.
        *   **Poor (1):** No documentation, cryptic code.

4.  **Generate Human Testing Script:**
    *   Based on the `PRD.md` and all task acceptance criteria, generate a comprehensive step-by-step testing script
    *   Include test cases for:
        *   Initial rendering and visibility
        *   User interactions (keyboard, mouse, UI controls)
        *   Performance (FPS, responsiveness)
        *   Edge cases and boundaries
        *   Visual quality and aesthetics
    *   Use checklist format for easy manual testing
    *   Include space for tester notes and pass/fail marking

5.  **Compile Evaluation Report:**
    *   Summarize automated test results (or note if tests weren't created)
    *   Provide scores from code quality rubric with justifications
    *   List files created/modified
    *   Note any deviations from original task plan
    *   Include human testing script
    *   Highlight any known issues or technical debt
    *   Present report for human review and approval

6.  **Iterative Improvement:**
    *   Based on human testing feedback, iterate on implementation
    *   Document what changed and why
    *   Re-run validation after significant changes
