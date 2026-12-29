---
title: 'TMUX and Claude Agent Teams Configuration'
description:
  'The minimal settings I use to turn on Claude Code agent teams and have each
  teammate open in its own tmux split pane.'
published: 'December 29, 2026 15:32'
tags: ['claude-code', 'tmux', 'agent-teams', 'agent-orchestration']
---

# Requirements

- The latest version of Claude Code
- tmux

## 1. Configure

Add this to a `settings.json`:

```json
{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  },
  "preferences": {
    "tmuxSplitPanes": true
  }
}
```

Where the file lives depends on the scope you want:

| Scope                | File                                        |
| -------------------- | ------------------------------------------- |
| All of your projects | `~/.claude/settings.json`                   |
| One project          | `.claude/settings.json` in the project root |

What the two settings do:

- `CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS` turns on the experimental agent teams
  feature.
- `tmuxSplitPanes` opens each teammate in its own tmux pane, so you can watch
  them all work at once.

## 2. Start Claude Code inside tmux

Split panes only appear when Claude Code runs inside a tmux session:

```bash
cd your-project
tmux new-session -s claude-work
claude
```

## 3. Trigger an agent team

Ask for one in plain language:

```text
Create an agent team
```

Or point it at a task:

```text
Read PLAN.md `Step 0.1` and create an agent team to explore this from different angles
```

## 4. Define your team in `CLAUDE.md`

Describe each agent once and Claude reuses the roles:

```markdown
## Agent 1 - Rust Senior Developer

- **Name:** `Rust Senior Developer`
- **Model:** `Sonnet 5.5 Thinking Medium`
- **Sub-agent type:** `Senior Rust DevOps Engineer`
- **Instruction:** You are a senior Rust developer ...
```

> **Note:** `claude --dangerously-skip-permissions` skips every permission
> prompt, which keeps a team of agents from stalling on approvals. Only use it
> in a project you trust, ideally in a sandbox.

## 5. Turn the session into a skill

Once the team has done its job, send a follow-up prompt asking Claude to turn
the conversation into a reusable `SKILL.md`, so you can repeat the workflow
without re-explaining it:

```text
Create a reusable SKILL.md based on this conversation
```
