# Agent Workflow: Iterate & Improve

**Objective:** To reflect on the completed feature, document learnings, and improve the development process for future features.

**Instructions:**

## 1. Feature Retrospective

Analyze what happened during the feature development:

*   **What Went Well:**
    *   Which parts of the workflow were smooth?
    *   Which decisions proved to be good choices?
    *   What practices should we continue?
    
*   **What Didn't Go Well:**
    *   Where did we encounter friction or blockers?
    *   What caused rework or confusion?
    *   Which estimates were significantly off?
    
*   **What We Learned:**
    *   New insights about the technology stack
    *   Discoveries about user needs or preferences
    *   Better understanding of architectural patterns

## 2. Document Improvements

Update project documents based on learnings:

*   **PAD.md Updates:**
    *   Add new architectural patterns discovered
    *   Update technology decisions if changes were made
    *   Refine principles based on real-world application
    *   Document new data models or types added
    
*   **Template Updates:**
    *   Improve PRD template based on what was useful/missing
    *   Refine task template with better sections
    *   Add examples from completed work
    
*   **Command Updates:**
    *   Adjust workflows that didn't match reality
    *   Add new steps that proved necessary
    *   Remove steps that were impractical
    *   Clarify ambiguous instructions

## 3. Create Feature Summary

Document the completed feature:

*   **Create `feature-X/SUMMARY.md`:**
    ```markdown
    # Feature-X Summary
    
    **Completed:** YYYY-MM-DD
    **Status:** ✅ Complete | ⚠️ Partial | ❌ Incomplete
    
    ## What Was Built
    - List of deliverables
    - Key components created
    - Features implemented
    
    ## Changes from Original Plan
    - What changed and why
    - Scope adjustments
    - Technical pivots
    
    ## Key Learnings
    - Technical insights
    - Process improvements
    - User feedback incorporated
    
    ## Known Issues / Technical Debt
    - Items deferred
    - Areas needing improvement
    - Future enhancements
    
    ## Metrics
    - Files created/modified: X
    - Lines of code: ~X
    - Development time: X days
    - Test coverage: X% (if applicable)
    ```

## 4. Update Project Documentation

*   **README.md:**
    *   Update feature list
    *   Add screenshots or demo GIFs
    *   Update setup instructions if changed
    
*   **CHANGELOG.md:**
    *   Document new features added
    *   Note breaking changes
    *   List bug fixes

## 5. Prepare for Next Feature

*   **Review Feature Backlog:**
    *   Prioritize next features based on learnings
    *   Adjust scope of upcoming features
    
*   **Update Estimates:**
    *   Refine time estimates based on actual completion
    *   Adjust complexity assessments
    
*   **Identify Dependencies:**
    *   Note infrastructure needed for next feature
    *   Plan any refactoring before starting

## 6. Git Housekeeping

*   **Merge Feature Branch:**
    *   Ensure feature branch is fully committed
    *   Merge to main branch (or appropriate integration branch)
    *   Tag release if applicable: `git tag v0.1.0`
    
*   **Clean Up:**
    *   Delete obsolete branches
    *   Archive completed documentation
    
*   **Backup:**
    *   Push to remote repository
    *   Ensure no work is lost

## 7. Celebrate & Reset

*   **Acknowledge Progress:**
    *   Review what was accomplished
    *   Celebrate wins, even small ones
    
*   **Mental Reset:**
    *   Clear completed tasks from todo list
    *   Set fresh context for next feature
    *   Prepare mindset for new challenges

---

**Output of this phase:** 
- Updated PAD, templates, and commands
- Feature summary document
- Updated README/CHANGELOG
- Clean git state
- Clear path forward for next feature
