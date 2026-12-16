---
title: 'macOS User Management Commands'
description:
  'Common macOS commands for creating, deleting, and managing users and admin
  privileges from the terminal.'
published: 'December 16, 2026 10:04'
tags: ['terminal', 'commands', 'macos', 'user-management']
---

# Quick reference

| Task                    | Command                                                      |
| ----------------------- | ------------------------------------------------------------ |
| Create user             | `sudo sysadminctl -addUser username -password -`             |
| Create admin            | `sudo sysadminctl -addUser username -password - -admin`      |
| Reset password          | `sudo sysadminctl -resetPasswordFor username -newPassword -` |
| Change own password     | `passwd`                                                     |
| Switch user (Terminal)  | `su - username`                                              |
| Return to previous user | `exit`                                                       |
| Delete user             | `sudo sysadminctl -deleteUser username`                      |
| List users              | `dscl . list /Users`                                         |
| View user details       | `dscl . read /Users/username`                                |
| List administrators     | `dscl . read /Groups/admin GroupMembership`                  |
| Add admin privileges    | `sudo dseditgroup -o edit -a username -t user admin`         |
| Remove admin privileges | `sudo dseditgroup -o edit -d username -t user admin`         |

> **NOTE:** Security tip: Avoid putting actual passwords directly in Terminal
> commands. Use - when supported to receive a password prompt instead of
> exposing passwords in shell history or process arguments.

## Resources

- [Apple Support: macOS user accounts](https://support.apple.com/en-gb/102547)
- [Apple Support: Mac User Guide](https://support.apple.com/en-my/guide/mac-help/-mh15191/mac)
- [sysadminctl command reference](https://okojyo-soft.com/commands/en/macos/sysadminctl/)
