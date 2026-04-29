# Launch Readiness Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prepare STACK NOTES for a first public launch by tightening the About page, adding a launch checklist, and planning the first real article batch.

**Architecture:** Keep this milestone static and documentation-first. The About page stays an Astro page, launch readiness lives in Markdown docs, and the existing smoke checker verifies the most important public-facing copy.

**Tech Stack:** Astro 5, Markdown docs, Node.js smoke checks.

---

## File Structure

- Modify `scripts/check-site.mjs`: assert the generated About page contains publish-ready identity, topics, and contact copy.
- Modify `src/pages/about.astro`: replace placeholder prose with a stronger author page and launch-friendly link cards.
- Create `docs/launch-checklist.md`: step-by-step checklist for content, metadata, deployment, and post-launch checks.
- Create `docs/first-articles.md`: first article batch plan with concrete article briefs.

---

### Task 1: Launch Readiness Smoke Checks

**Files:**
- Modify: `scripts/check-site.mjs`

- [ ] **Step 1: Add failing assertions for About page content**

Add checks requiring the generated About page to include `写作坐标`, `工程记录`, `AI 工具链`, `项目复盘`, and `联系 tsunami`.

- [ ] **Step 2: Run the smoke checker before implementation**

Run: `npm run build && node scripts/check-site.mjs`

Expected: FAIL because the current About page still contains placeholder-level sections.

---

### Task 2: Public About Page

**Files:**
- Modify: `src/pages/about.astro`

- [ ] **Step 1: Replace placeholder content**

Use an editorial, blue-white layout consistent with the existing site. The page should explain who tsunami is, what STACK NOTES records, what readers can expect, and how to replace contact links later.

- [ ] **Step 2: Run verification**

Run: `npm run build && node scripts/check-site.mjs`

Expected: PASS for launch-readiness smoke checks.

---

### Task 3: Launch Checklist And Article Plan

**Files:**
- Create: `docs/launch-checklist.md`
- Create: `docs/first-articles.md`

- [ ] **Step 1: Create launch checklist**

Cover local verification, domain/SITE_URL, About/contact replacement, RSS/sitemap checks, mobile visual QA, and post-launch checks.

- [ ] **Step 2: Create first article plan**

Define 5 concrete article briefs: launch essay, debugging note, AI toolchain note, project retrospective, and reading/thinking note.

- [ ] **Step 3: Run final verification**

Run: `npm run verify`

Expected: PASS with Astro check, build, and smoke checks.

---

## Self-Review

- Spec coverage: The plan covers launch checklist, About page improvement, first article planning, and verification.
- Placeholder scan: Contact links intentionally use safe replaceable examples because the real public links are not known yet.
- Scope check: This milestone avoids search, comments, analytics, CMS, and deployment automation.
