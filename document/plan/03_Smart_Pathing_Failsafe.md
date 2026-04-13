# [MM-Skill] Smart Pathing & Fail-safe Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement automated output path calculation based on source VTT and a fail-safe refinement workflow (Auto-Web with Chat Fallback).

**Architecture:** Update `SKILL.md` to define the "Smart Pathing" and "Fail-safe Refinement" logic for agents. Update `editor-server.ts` to improve error reporting for the fail-safe trigger.

**Tech Stack:** Node.js, Markdown (SKILL.md).

---

### Task 1: Update SKILL.md with Smart Pathing Logic

**Files:**
- Modify: `product/mm-skill/SKILL.md`

- [ ] **Step 1: Add Smart Pathing Section**
Define how the agent should determine the output path if not specified by the user.

- [ ] **Step 2: Add specific prompt examples for pathing**

### Task 2: Update SKILL.md with Fail-safe Refinement Logic

**Files:**
- Modify: `product/mm-skill/SKILL.md`

- [ ] **Step 1: Define Auto-Web & Chat Fallback Workflow**
Remove the "asking" step and mandate automatic execution with a fallback.

- [ ] **Step 2: Add chat preview template for fallback**

### Task 3: Improve Editor Server Error Reporting

**Files:**
- Modify: `src/tools/editor-server.ts`

- [ ] **Step 1: Add specific error logging for the agent to detect failure**
Ensure the server prints a clear error message if it cannot bind to the port.

### Task 4: Re-bundle and Synchronize

**Files:**
- Modify: `scripts/build.ts`
- Test: `product/mm-skill/dist/mm-editor-server.js`

- [ ] **Step 1: Run the build script to update the bundles**
- [ ] **Step 2: Verify the new bundle contains the error logic**

### Task 5: Update Documentation Files

**Files:**
- Modify: `document/plan/02_Bundled_Skill_Design.md`
- Modify: `document/log/2026-04-13.md`
- Modify: `document/handover/2026-04-13_MM_Skill_Handover.md`

- [ ] **Step 1: Update design doc with fail-safe architecture**
- [ ] **Step 2: Update work log with today's final enhancements**
- [ ] **Step 3: Update handover with instructions for the new features**
