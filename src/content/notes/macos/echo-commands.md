---
title: 'echo Commands'
description:
  'Common echo commands on macOS for printing text, variables, and command
  output, and for writing to files.'
published: 'December 15, 2026 09:02'
tags: ['terminal', 'commands', 'macos', 'zsh']
---

`echo` prints its arguments to standard output. On macOS, zsh runs its own
built-in `echo`, which differs from `/bin/echo`.

> **NOTE:** zsh's built-in `echo` interprets backslash escapes like `\n` by
> default. `/bin/echo` does not, and it has no `-e` flag. Use `printf` for
> output that must behave the same everywhere.

| Command                       | Description                                |
| ----------------------------- | ------------------------------------------ |
| `echo "text"`                 | Print a string                             |
| `echo -n "text"`              | Print without a trailing newline           |
| `echo "line1\nline2"`         | Print two lines (zsh interprets `\n`)      |
| `echo -E "line1\nline2"`      | Print `\n` literally (zsh only)            |
| `echo $HOME`                  | Print the home directory                   |
| `echo $SHELL`                 | Print your login shell                     |
| `echo $?`                     | Print the exit code of the last command    |
| `echo "$PATH" \| tr ':' '\n'` | Print each `PATH` entry on its own line    |
| `echo $(date)`                | Print the output of a command              |
| `echo $((2 + 3))`             | Print the result of arithmetic             |
| `echo *`                      | Print the files in the current directory   |
| `echo "text" > file.txt`      | Write to a file, replacing its contents    |
| `echo "text" >> file.txt`     | Append to a file                           |
| `echo -n "text" \| pbcopy`    | Copy a string without a trailing newline   |
| `type -a echo`                | Show the built-in and `/bin/echo` versions |
