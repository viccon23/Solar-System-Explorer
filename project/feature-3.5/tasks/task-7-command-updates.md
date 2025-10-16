# Task 7: Update Command Workflows

**1. Description**

Refine the command workflow documents (design, plan, implement, validate, iterate) based on practical experience from Features 1-3.5. Adjust workflows that didn't match reality, add steps that proved necessary, remove steps that were impractical, and clarify ambiguous instructions for AI agents.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   All command workflows reflect actual development practices from Features 1-3.5
*   Workflows include clear decision points and branching logic
*   Each workflow references the appropriate templates and PAD sections
*   Workflows clarify when to use TDD vs. visual-first development
*   Commands include error handling and fallback strategies
*   All ambiguous instructions have been clarified or removed

**4. Files to be Modified/Created**

*   `commands/design.md` - Design/PRD creation workflow
*   `commands/plan.md` - Task planning workflow
*   `commands/implement.md` - Implementation workflow
*   `commands/validate.md` - Validation/testing workflow
*   `commands/iterate.md` - Retrospective/improvement workflow

**5. Dependencies**

*   Task 5 (Code Cleanup) - Full perspective on what worked
*   Task 6 (Template Updates) - Commands reference updated templates

**6. Low-Level Steps (Ordered, information-dense)**

1. **Review design.md - PRD Creation Workflow**
    - File: `commands/design.md`
    - Check if current steps match how PRDs were actually created
    - Identify missing steps:
        - Should agent check PAD first to verify tech stack?
        - Should agent review previous PRDs for consistency?
        - Should agent identify if PAD needs updates before PRD?
    - Add clarifications:
        - When to make assumptions vs. ask questions
        - How much technical detail in PRD vs. task level
        - Guidance on scoping (in-scope vs. out-of-scope)

2. **Update design.md**
    - File: `commands/design.md`
    - Add step: "Review PAD.md to verify proposed tech stack is approved"
    - Add step: "Identify if PRD requires PAD updates and propose them first"
    - Add step: "Review similar previous features for consistency"
    - Clarify scope guidance: Features should be implementable in 3-7 tasks
    - Add note about 3D features requiring visual descriptions
    - Add decision point: "If feature requires new library, MUST update PAD first"

3. **Review plan.md - Task Planning Workflow**
    - File: `commands/plan.md`
    - Check if PRP framework was followed consistently
    - Identify missing guidance:
        - How granular should tasks be?
        - When to create user verification points?
        - How to identify task dependencies?
    - Add clarifications:
        - Task complexity estimation
        - When to split vs. combine tasks
        - Test plan detail level

4. **Update plan.md**
    - File: `commands/plan.md`
    - Add step: "Identify natural verification points (after related task groups)"
    - Add guidance: "Tasks should be completable in 1-3 hours of work"
    - Add note: "Pure functions → separate task, 3D components → can be grouped"
    - Clarify test plan expectations:
        - Pure functions MUST have unit test plan
        - 3D components MUST have visual test plan
        - Integration points MUST have integration test plan
    - Add dependency analysis step: "Create task dependency graph"

5. **Review implement.md - Implementation Workflow**
    - File: `commands/implement.md`
    - This was updated in Feature-2, check if further refinements needed
    - Verify TDD vs. visual-first guidance is clear
    - Check if commit message format is followed
    - Identify missing steps:
        - When to run tests during implementation?
        - How often to commit?
        - When to ask for user verification?

6. **Update implement.md**
    - File: `commands/implement.md`
    - Already has good TDD vs. visual-first guidance - keep it
    - Add step: "Run tests after each logical code section is complete"
    - Add step: "Commit after each acceptance criterion is met (not just at task end)"
    - Clarify validation steps:
        - For pure functions: Run unit tests FIRST
        - For 3D components: Run dev server and visual check FIRST
        - For both: Check TypeScript compilation
    - Add note: "If implementation reveals issues with task plan, document and adjust"

7. **Review validate.md - Validation Workflow**
    - File: `commands/validate.md`
    - This was updated in Feature-2, check if further refinements needed
    - Verify code quality rubric is still appropriate
    - Check if human testing script generation is clear
    - Identify improvements:
        - Should validation happen per-task or per-feature?
        - How to handle validation failures?
        - When to iterate vs. move forward?

8. **Update validate.md**
    - File: `commands/validate.md`
    - Already has good structure - minimal changes needed
    - Clarify: "Validation can be per-task (for critical tasks) or per-feature"
    - Add step: "After validation failure, create remediation task or fix immediately"
    - Add note: "Visual features: Human testing is PRIMARY validation method"
    - Update code quality rubric to emphasize:
        - Separation of logic from rendering (testability)
        - Consistent coordinate systems (for 3D)
        - Performance (60 FPS target)

9. **Review iterate.md - Retrospective Workflow**
    - File: `commands/iterate.md`
    - This is well-structured already
    - Check if all sections were actually used in Features 1-3
    - Identify missing elements:
        - Performance metrics collection?
        - Code size/complexity metrics?
        - Time tracking for estimation improvement?

10. **Update iterate.md**
    - File: `commands/iterate.md`
    - Add metrics to Feature Summary section:
        - Actual time vs. estimated time
        - Number of bugs found in validation
        - Test coverage percentage (for tested files)
        - Performance impact (FPS before/after)
    - Add step: "Compare actual task completion order to planned order"
    - Add step: "Document any PAD violations and why they occurred"
    - Add note: "Iterate phase is OPTIONAL for small features (like 3.5)"

11. **Add Cross-References Between Commands**
    - All command files should reference each other:
        - design.md → next: plan.md
        - plan.md → next: implement.md
        - implement.md → next: validate.md
        - validate.md → next: iterate.md (or back to implement.md if issues)
        - iterate.md → next: design.md (for next feature)
    - Add "Prerequisites" section to each command
    - Add "Outputs" section to each command

12. **Add Error Handling Guidance**
    - In each command file, add section: "If something goes wrong:"
        - design.md: If PRD unclear → ask human for clarification
        - plan.md: If dependencies complex → create dependency graph
        - implement.md: If test fails → debug before continuing
        - validate.md: If validation fails → fix or document as known issue
        - iterate.md: If major issues found → consider hotfix before next feature

**7. Test Plan**

*   **7.1. Workflow Validation:**
    *   Test case 1: Trace Feature-1 development - does it follow updated workflows?
    *   Test case 2: Trace Feature-2 development - does it follow updated workflows?
    *   Test case 3: Trace Feature-3 development - does it follow updated workflows?
    *   Test case 4: Identify any gaps where workflows didn't match reality

*   **7.2. Consistency Checks:**
    *   Check 1: All commands reference correct templates
    *   Check 2: All commands reference correct PAD sections
    *   Check 3: Command sequence forms complete development cycle
    *   Check 4: No contradictory guidance between commands

*   **7.3. Clarity Review:**
    *   Review 1: AI agent could follow workflows without human help
    *   Review 2: Decision points have clear criteria
    *   Review 3: Error handling is specified for common issues
    *   Review 4: Examples are provided where helpful

**8. Key Improvements to Implement**

*   **All Commands:**
    - Add "Prerequisites" and "Outputs" sections
    - Add "Error Handling" section
    - Add navigation to next/previous command
    - Add estimated time for each phase

*   **design.md:**
    - Emphasize PAD review before starting PRD
    - Clarify scoping guidance (3-7 tasks per feature)
    - Add decision point for PAD updates

*   **plan.md:**
    - Add task granularity guidance (1-3 hours per task)
    - Add user verification point guidance
    - Add dependency graph creation step

*   **implement.md:**
    - Already good, minor clarifications on testing frequency
    - Add commit frequency guidance

*   **validate.md:**
    - Clarify when to validate (per-task vs. per-feature)
    - Add remediation step for failures

*   **iterate.md:**
    - Add metrics collection for improvement
    - Make iterate phase optional for small features

**9. Notes**

*   These workflows are for AI agents, not humans - optimize for clarity
*   Workflows should be prescriptive enough to be useful but flexible enough to adapt
*   Each command should be independently readable (with context)
*   Commands evolve with project - this won't be the last update
