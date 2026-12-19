---
title: 'Claude Code Desktop App Multi-Agent Orchestration'
description:
  'My notes from exploring the Claude Code desktop app, where I run several
  sessions in one window, give each a single responsibility, hand off before the
  context window fills up, and keep using my Vim config.'
published: 'December 18, 2026 04:31'
tags: ['claude', 'claude-code', 'agents', 'workflow']
---

<script>
  import panes from '#lib/assets/claude-code-panes.svg'
</script>

<img
  src={panes}
  width="780"
  height="480"
  alt="Five Claude Code sessions: a terminal on the left, docs, gaps, email and execute in a grid on the right"
  style="width: 100%; max-width: 618px; height: auto; margin-top: 1.5rem"
/>

I run several Claude Code sessions side by side in the Claude Code desktop app.
Each session has one job and doesn't step on the others.

## Layout

| Pane         | Responsibility                                                                         |
| ------------ | -------------------------------------------------------------------------------------- |
| Left         | Terminal for code review, like `git diff`                                              |
| Top left     | Docs: analyze the customer email and Gong recordings, then hand off to Gaps            |
| Top right    | Gaps: find gaps and decisions the customer must make, write `PLAN.md`, draft the email |
| Bottom left  | Email: check the customer's reply, then hand off to Docs and Gaps                      |
| Bottom right | Execute: run `PLAN.md` from Step 0.1 and apply updates from Gaps                       |

Every update in Docs is handed to Gaps. Gaps then either drafts a follow-up
email or updates Execute.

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
