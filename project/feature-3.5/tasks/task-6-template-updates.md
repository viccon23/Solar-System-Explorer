# Task 6: Update Templates Based on Learnings

**1. Description**

Review and update the PRD and task templates based on practical experience from implementing Features 1-3.5. Identify sections that proved useful vs. those that were redundant, add missing sections that would have been helpful, and incorporate examples from completed work.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   PRD template includes all sections that proved valuable in Features 1-3.5
*   Task template includes all sections that aided implementation
*   Both templates remove or revise sections that were consistently skipped or unhelpful
*   Templates include brief examples from actual completed features
*   Templates reference the PAD and command workflows where appropriate
*   Both templates are clear enough for an AI agent to follow without human intervention

**4. Files to be Modified/Created**

*   `templates/PRD_template.md` - Update based on learnings
*   `templates/task_template.md` - Update based on learnings

**5. Dependencies**

*   Task 5 (Code Cleanup) - Should be complete to have full perspective on what worked/didn't

**6. Low-Level Steps (Ordered, information-dense)**

1. **Review Existing PRD Documents**
    - Review files:
        - `feature-1/PRD.md`
        - `feature-2/PRD.md`
        - `feature-3/PRD.md`
        - `feature-3.5/PRD.md`
    - Identify common patterns across all PRDs
    - Note which sections were consistently filled out vs. skipped
    - Note which sections proved most useful during implementation

2. **Review Existing Task Documents**
    - Review files in:
        - `feature-1/tasks/*.md`
        - `feature-2/tasks/*.md`
        - `feature-3/tasks/*.md`
        - `feature-3.5/tasks/*.md`
    - Identify which task sections were most helpful to implementers
    - Note if any sections were consistently left empty or vague
    - Check if Low-Level Steps were detailed enough

3. **Identify PRD Template Improvements**
    - Check if these sections were useful:
        - [ ] Overview (Objective, Background, Scope)
        - [ ] User Stories
        - [ ] Functional Requirements
        - [ ] Non-Functional Requirements
        - [ ] UI/UX section
        - [ ] Metrics of Success
        - [ ] Acceptance Criteria
        - [ ] Technical Decisions
    - Consider adding:
        - Feature complexity estimate (Small/Medium/Large)
        - Estimated number of tasks
        - Visual reference section (for 3D features)
        - Known risks or challenges

4. **Update PRD Template**
    - File: `templates/PRD_template.md`
    - Add "Feature Complexity" section after Overview
    - Expand UI/UX section with 3D-specific subsections:
        - Visual Design Notes (materials, lighting, colors)
        - 3D Interaction Patterns
        - Performance Targets
    - Add "Known Risks" section before Technical Decisions
    - Add examples in comments from actual features
    - Clarify that 3D features should prioritize visual descriptions

5. **Identify Task Template Improvements**
    - Check if these sections were useful:
        - [ ] Description
        - [ ] Parent Feature link
        - [ ] Acceptance Criteria
        - [ ] Files to Modify/Create
        - [ ] Dependencies
        - [ ] Low-Level Steps
        - [ ] Test Plan (Unit/Visual/Integration)
    - Consider adding:
        - Estimated implementation time
        - Risk level (Low/Medium/High)
        - Whether TDD is applicable
        - Code review checklist

6. **Update Task Template**
    - File: `templates/task_template.md`
    - Add "Estimated Time" and "Risk Level" fields after Description
    - Add "Testing Strategy" note (TDD for utils, visual for 3D)
    - In Test Plan section, clarify when unit tests are expected vs. manual
    - Add note about using semantic variable names in pseudo-code
    - Add example pseudo-code in comments
    - Emphasize that Low-Level Steps should be implementation-ready

7. **Add Cross-References**
    - In PRD template:
        - Reference PAD.md as prerequisite reading
        - Reference command workflows (design.md, plan.md)
    - In task template:
        - Reference implement.md workflow
        - Reference validate.md for test plan guidance

8. **Add Inline Examples**
    - In PRD template:
        - Add example user story from Feature-1 (planet visualization)
        - Add example acceptance criterion from Feature-2 (moon orbits)
    - In task template:
        - Add example Low-Level Step from orbital mechanics task
        - Add example test case from asteroid generation task

**7. Test Plan**

*   **7.1. Template Validation:**
    *   Test case 1: Use updated PRD template to draft a hypothetical Feature-4 - should be clearer
    *   Test case 2: Use updated task template to draft a hypothetical task - should provide better guidance
    *   Test case 3: Review with human developer - get feedback on improvements

*   **7.2. Consistency Checks:**
    *   Check 1: PRD template matches actual PRD structure used in Features 1-3.5
    *   Check 2: Task template matches actual task structure used in Features 1-3.5
    *   Check 3: Templates reference correct PAD sections and command files

*   **7.3. Content Review:**
    *   Review 1: All TODO/placeholder sections have clear instructions
    *   Review 2: Examples are accurate and helpful
    *   Review 3: Templates are concise but complete (not too verbose)

**8. Specific Improvements to Consider**

*   **PRD Template:**
    - Add feature type classification (New Feature / Enhancement / Refinement / Bug Fix)
    - Add "Testing Approach" section (Unit vs. Visual vs. Manual)
    - Clarify difference between Acceptance Criteria (feature-level) and Test Cases (task-level)
    - Add note about when to update PAD vs. when to reference it

*   **Task Template:**
    - Add "Complexity" field (Trivial / Low / Medium / High)
    - Add "Type" field (Pure Logic / 3D Visual / UI Component / Data / Integration)
    - In Low-Level Steps, emphasize including file paths and line numbers
    - Add examples of good vs. bad pseudo-code
    - Clarify that test plan should be comprehensive enough for validation phase

**9. Notes**

*   Templates should be living documents - they can evolve further
*   Balance between being prescriptive and flexible
*   Templates are guides for AI agents, not rigid contracts
*   Focus on sections that improve implementation quality and reduce ambiguity
