#!/usr/bin/env node
/**
 * Deterministic test selection for CI.
 *
 * Maps a git diff to a set of Playwright test files/tags to run instead of
 * the full suite. Implements the rules described in
 * .github/skills/test-impact-analysis/SKILL.md — read that first if you're
 * changing this file.
 *
 * ADAPT BEFORE RELYING ON THIS: this boilerplate's own tests/ folder targets
 * public demo sites (playwright.dev), not application code living in this
 * repo, so out of the box there's no real "app source changed" signal to
 * react to. Fill in APP_SOURCE_GLOBS below once this points at your actual
 * application — either because your app lives in this same repo, or because
 * this script runs in your app repo's CI with this tests/ folder checked out
 * alongside it. Until then, this script only reacts to changes inside
 * tests/, .github/, and the config files listed in FULL_SUITE_TRIGGERS.
 *
 * Usage: node scripts/select-tests.mjs
 * Env: DIFF_BASE, DIFF_HEAD (git refs to diff between; default HEAD~1..HEAD)
 * Output: a JSON object on stdout — { changedFiles, mode, reason, files }
 * Exit code: 0 for selected/none/low-confidence, 2 when a full suite run is required
 */

import { execSync } from 'node:child_process';

const BASE = process.env.DIFF_BASE || 'HEAD~1';
const HEAD = process.env.DIFF_HEAD || 'HEAD';

// Fill these in for your project — path prefixes, checked with startsWith().
// Example: ['src/', 'app/']
const APP_SOURCE_GLOBS = [];

const FULL_SUITE_TRIGGERS = [
  'package.json',
  'package-lock.json',
  'playwright.config.ts',
  'tests/fixtures/',
  'tests/pages/',
  '.github/workflows/',
];

function changedFiles() {
  try {
    const out = execSync(`git diff --name-only ${BASE} ${HEAD}`, { encoding: 'utf8' });
    return out.split('\n').map((f) => f.trim()).filter(Boolean);
  } catch (err) {
    // Most likely cause: BASE doesn't exist yet (e.g. the very first commit
    // on a branch). Fail toward the full suite rather than silently running
    // nothing — see the test-impact-analysis skill's safety-net rule.
    return null;
  }
}

function decide(files) {
  if (files === null) {
    return {
      mode: 'full',
      reason: `Could not compute a diff between ${BASE} and ${HEAD} (e.g. first commit on a branch) — defaulting to full suite.`,
      files: [],
    };
  }

  if (files.some((f) => FULL_SUITE_TRIGGERS.some((t) => f.startsWith(t)))) {
    return {
      mode: 'full',
      reason: 'A shared/config file changed — see FULL_SUITE_TRIGGERS in this script.',
      files: [],
    };
  }

  const directTestChanges = files.filter(
    (f) => f.startsWith('tests/e2e/') || f.startsWith('tests/api/')
  );

  const appChangesButNoGlobsConfigured =
    APP_SOURCE_GLOBS.length === 0 &&
    files.length > 0 &&
    directTestChanges.length === 0 &&
    !files.every((f) => f.startsWith('docs/') || f.startsWith('.github/prompts/'));

  if (directTestChanges.length > 0) {
    return {
      mode: 'selected',
      reason: 'Directly changed test file(s).',
      files: directTestChanges,
    };
  }

  if (files.length === 0) {
    return { mode: 'none', reason: 'No changed files detected.', files: [] };
  }

  if (appChangesButNoGlobsConfigured) {
    return {
      mode: 'low-confidence',
      reason:
        'Changed files don\'t match a known test-file rule, and APP_SOURCE_GLOBS isn\'t configured yet, so this script can\'t map them to tests. Defaulting to the smoke suite; route to the CI Test Selector agent to review whether broader coverage is needed, and configure APP_SOURCE_GLOBS for your app.',
      files: ['@smoke'],
    };
  }

  return {
    mode: 'none',
    reason: 'Only docs/prompt files changed — no test execution needed.',
    files: [],
  };
}

const files = changedFiles();
const decision = decide(files);

console.log(JSON.stringify({ changedFiles: files ?? [], ...decision }, null, 2));

process.exit(decision.mode === 'full' ? 2 : 0);
