---
name: frontend-review
description: Use when the user types /frontend-review to have frontend changes audited by the frontend-code-reviewer agent.
argument-hint: "[files, commit range, or focus]"
disable-model-invocation: true
context: fork
agent: frontend-code-reviewer
background: false
---

Review the frontend changes in this repository and report your findings.

Scope requested by the user (may be empty): $ARGUMENTS

If it names no files or commits, review uncommitted frontend changes, including untracked files. If there are none, review `main...HEAD`. Treat anything else in it as the focus.
