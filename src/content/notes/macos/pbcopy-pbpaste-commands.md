---
title: 'pbcopy and pbpaste Commands'
description:
  'Common macOS `pbcopy` and `pbpaste` commands for moving terminal output to
  and from the clipboard.'
published: 'December 15, 2026 09:00'
tags: ['terminal', 'commands', 'macos']
---

`pbcopy` copies its standard input to the macOS clipboard. `pbpaste` writes the
clipboard to standard output.

| Command                               | Description                                |
| ------------------------------------- | ------------------------------------------ |
| `pwd \| pbcopy`                       | Copy the current directory path            |
| `pwd \| tr -d '\n' \| pbcopy`         | Copy the path without a trailing newline   |
| `cat file.txt \| pbcopy`              | Copy the contents of a file (with `cat`)   |
| `bat file.txt \| pbcopy`              | Copy the contents of a file (with `bat`)   |
| `pbcopy < file.txt`                   | Copy a file's contents (no `cat` or `bat`) |
| `git diff \| pbcopy`                  | Copy the current git diff                  |
| `git branch --show-current \| pbcopy` | Copy the current branch name               |
| `ls \| pbcopy`                        | Copy a directory listing                   |
| `history \| tail -n 20 \| pbcopy`     | Copy the last 20 commands                  |
| `echo "text" \| pbcopy`               | Copy a string                              |
| `pbpaste`                             | Print the clipboard                        |
| `pbpaste > file.txt`                  | Save the clipboard to a file               |
| `pbpaste \| sort \| pbcopy`           | Transform the clipboard in place           |
| `pbcopy < /dev/null`                  | Clear the clipboard                        |
