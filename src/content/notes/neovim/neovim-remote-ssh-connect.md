---
title: 'Neovim 0.13 Remote SSH with :connect'
description:
  'Notes and references on the `:connect` command in Neovim 0.13 (nightly),
  which attaches a local UI to a remote Neovim server over SSH.'
published: 'December 9, 2026 02:26'
tags: ['neovim', 'nightly', 'ssh']
---

Neovim 0.13 (currently nightly) can attach a local UI to a Neovim server running
on another machine over SSH with `:connect`, so editing stays remote while the
interface runs locally.

## References

- [Connect UI to a different server](https://neovim.io/doc/user/gui/#remote-ssh)
  – official docs for remote SSH connections
- [Demo of remote-ssh `:connect` in Neovim 0.13](https://www.youtube.com/watch?v=kSWB59cAhdk)
  – video demo by Justin M. Keyes
