---
title: 'Claude Code Desktop App Multi-Agent Orchestration'
description:
  'My notes from exploring the Claude Code desktop app, where I run several
  sessions in one window, give each a single responsibility, hand off before the
  context window fills up, and keep using my Vim config.'
published: 'December 18, 2026 04:31'
tags: ['claude', 'claude-code', 'agents', 'workflow']
---

<div style="margin-top: 1.5rem; width: min(618px, calc(100vw - 2rem)); margin-inline: calc(50% - min(309px, 50vw - 1rem))">
  <enhanced:img
    src="#lib/assets/claude-code-preview.png"
    alt="Claude Code app with a terminal pane and four sessions in a grid"
    sizes="min(618px, 100vw)"
  />
</div>

I run several Claude Code sessions side by side in the Claude Code desktop app.
Each session has one job and doesn't step on the others.

## Layout

| Pane         | Responsibility                                                     |
| ------------ | ------------------------------------------------------------------ |
| Left         | Terminal for code review, refactoring, and git operations          |
| Top left     | Planning and writing docs and ADRs (architecture decision records) |
| Top right    | Finding the gaps and creating `PLAN.md`                            |
| Bottom left  | Drafting an email to the customer about the gaps and decisions     |
| Bottom right | Executing the plan, starting at Step 0.1 in `PLAN.md`              |

The bottom left session builds on the top right session's output. Each gap it
finds becomes a decision I need from the customer.

## Claude Code App Default Keybindings

I'm using the default keybindings. I don't plan to stay on the Claude Code app
long term. I'll replicate this setup with Vim and herdr, so for now I'm only
learning from the app.

- `cmd+j` opens the built-in terminal
- `cmd+shift+|` maximizes the terminal, then `ctrl+b` closes the sidebar
- `cmd+ctrl+|` opens a new session to the right, and `cmd+ctrl+-` opens one
  below
- `ctrl+[` and `ctrl+]` switch between sessions

## Rules I follow

- Every session has its own responsibility.
- I give each session the session IDs of the others, so it can read their
  transcripts and stay aligned with what they're doing.
- Each session has a 400K-token context window, but I don't fill it. Before I
  reach 100K tokens, I ask the session to write a handoff prompt, and a new
  session picks up where we left off.

> **NOTE:** The handoff prompt is what makes a fresh session useful. It carries
> over what was decided and what's next, so the new session doesn't start cold.

## What I'm still learning

- How context window usage affects output quality
- When to start a new session instead of continuing one
- A better way to orchestrate multiple sessions
