---
title: 'Asahi Linux on MacBook Air M3'
description:
  'Install steps and hardware support notes for running Fedora Asahi Remix on a
  13-inch MacBook Air M3, replacing or dual-booting with macOS.'
published: 'December 12, 2026 18:18'
tags: ['operating-system', 'linux', 'asahi-linux', 'macos']
---

I’m considering either replacing macOS with Linux or dual-booting macOS and
Asahi Linux on my M3 MacBook Air. For programming, Python, Rust, web
development, and terminal-based work, it is now a viable option.

## How to install

Asahi Linux uses Fedora Asahi Remix.

1. Open Terminal.
2. Run the official installer:

```bash
curl -L https://alx.sh/ | sh
```

3. Follow the installation instructions.
4. After installation, update the system:

```bash
sudo dnf upgrade --refresh
```

## Hardware compatibility

| Component          | Support       |
| ------------------ | ------------- |
| Internal Display   | Supported     |
| Keyboard           | Supported     |
| Keyboard Backlight | Supported     |
| Trackpad           | Supported     |
| Wi-Fi              | Supported     |
| Bluetooth          | Supported     |
| Speakers           | Supported     |
| Webcam             | Supported     |
| Microphone         | Supported     |
| Sleep / Suspend    | Supported     |
| GPU Acceleration   | Limited       |
| Touch ID           | Not Supported |

## How to uninstall

Asahi installs three partitions:

- 2.5 GB APFS stub container
- EFI partition
- Linux root partition

To uninstall, delete all three from macOS, then give the space back to macOS.

> Never delete the `Apple_APFS_Recovery` partition (last on the disk). Disk and
> partition numbers below are examples, so substitute the ones from your own
> `diskutil list` output.

1. Boot into macOS and set it as the default startup disk (System Settings >
   Startup Disk).
2. Don't use the Disk Utility GUI. Use Terminal and list the partitions:

```bash
diskutil list
```

3. Delete the APFS stub container (the 2.5 GB "Asahi Linux" one):

```bash
diskutil apfs deleteContainer disk0s5
```

4. Delete the EFI and Linux filesystem partitions:

```bash
diskutil eraseVolume free free disk0s4
diskutil eraseVolume free free disk0s6
```

5. Expand the macOS container to fill the free space (use the macOS container
   `disk#` from `diskutil list`):

```bash
diskutil apfs resizeContainer disk4 0
```

## Resources

- [Asahi Fairydust Display](https://github.com/bharambetejas/asahi-fairydust-display)
- [Fedora Asahi Remix x86 emulation docs](https://docs.fedoraproject.org/en-US/fedora-asahi-remix/x86-support/)
- [Deleting an installation](https://asahilinux.org/docs/sw/deleting-an-install/)
- [Partitioning cheatsheet](https://asahilinux.org/docs/sw/partitioning-cheatsheet/)
