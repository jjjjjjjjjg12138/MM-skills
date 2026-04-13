# Update SKILL.md with Fail-safe Refinement Logic Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the refinement workflow in SKILL.md to be automatic with a chat fallback, removing the "asking" step.

**Architecture:** Modify the "Interactive Refinement" section of the SKILL.md file to mandate automatic server startup and provide a structured fallback for chat-based refinement if the server fails.

**Tech Stack:** Markdown

---

### Task 1: Update SKILL.md Refinement Workflow

**Files:**
- Modify: `product/mm-skill/SKILL.md`

- [ ] **Step 1: Replace the "Interactive Refinement & Direct Publishing (Zero-Return)" section with "Interactive Refinement Workflow (Fail-safe)"**

Update the section to mandate automatic execution and define the success/failure cases.

```markdown
2. **Interactive Refinement Workflow (Fail-safe)**:
   - The agent MUST automatically attempt to start the refinement server:
     - Command: `node dist/mm-editor-server.js playground/initial_summary.json`
   - **Success Case**: If the server starts, the agent says: "I've opened the web editor. Please refine the summary in your browser and click 'Confirm & Publish'."
   - **Failure Case (Fallback)**: If the server fails to start (e.g., port occupied, missing Node.js), the agent MUST:
     - Report: "Web editor failed to start. Let's refine here in the chat instead."
     - Display a structured text preview:
       ```text
       --- Meeting Summary Preview ---
       Participants: [List name (dept)]
       Project Status: [Category] - [Current Milestone]
       Next Steps: [Action Item (Owner)]
       -------------------------------
       ```
     - Action: Ask the user for any specific changes.
```

- [ ] **Step 2: Verify the content matches instructions exactly.**

Check that "asking" step is removed and fallback includes the structured template.

- [ ] **Step 3: Commit the change (if requested, but here I just complete the task).**
