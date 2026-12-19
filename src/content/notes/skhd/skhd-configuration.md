---
title: 'Skhd Configuration'
description:
  'Custom keyboard shortcuts for window management, navigation, resizing, and
  workspace control using skhd and yabai on macOS.'
published: 'December 19, 2026 4:41'
tags: ['macOS', 'skhd', 'yabai', 'window-management', 'tiling-window-manager']
---

```
# Focus window
alt - h : yabai -m window --focus west
alt - j : yabai -m window --focus south
alt - k : yabai -m window --focus north
alt - l : yabai -m window --focus east
alt - tab : yabai -m window --focus recent || yabai -m window --focus next || yabai -m window --focus first

# Swap window
shift + alt - h : yabai -m window --swap west
shift + alt - j : yabai -m window --swap south
shift + alt - k : yabai -m window --swap north
shift + alt - l : yabai -m window --swap east

# Focus or send to space (b/w, via macOS shortcuts: SIP is on)
alt - b : skhd -k "ctrl - left"
alt - w : skhd -k "ctrl - right"
shift + alt - b : yabai -m window --space prev && skhd -k "ctrl - left"
shift + alt - w : yabai -m window --space next && skhd -k "ctrl - right"

# Focus or send to display ([ ])
alt - 0x21 : yabai -m display --focus west
alt - 0x1E : yabai -m display --focus east
shift + alt - 0x21 : yabai -m window --display west; yabai -m display --focus west
shift + alt - 0x1E : yabai -m window --display east; yabai -m display --focus east

# Toggle window state
alt - f : yabai -m window --toggle zoom-fullscreen
alt - t : yabai -m window --toggle float; yabai -m window --grid 4:4:1:1:2:2 2>/dev/null; true
alt - e : yabai -m space --balance

# Rotate or mirror layout
shift + alt - r : yabai -m space --rotate 270
shift + alt - y : yabai -m space --mirror y-axis
shift + alt - x : yabai -m space --mirror x-axis

# Resize mode (alt-r, hjkl grow, shift+hjkl shrink, esc exits)
:: resize @
alt - r ; resize
resize < escape ; default
resize < return ; default
resize < h : yabai -m window --resize left:-40:0 || yabai -m window --resize right:-40:0
resize < l : yabai -m window --resize right:40:0 || yabai -m window --resize left:40:0
resize < k : yabai -m window --resize top:0:-40 || yabai -m window --resize bottom:0:-40
resize < j : yabai -m window --resize bottom:0:40 || yabai -m window --resize top:0:40
resize < shift - h : yabai -m window --resize left:40:0 || yabai -m window --resize right:40:0
resize < shift - l : yabai -m window --resize right:-40:0 || yabai -m window --resize left:-40:0
resize < shift - k : yabai -m window --resize top:0:40 || yabai -m window --resize bottom:0:40
resize < shift - j : yabai -m window --resize bottom:0:-40 || yabai -m window --resize top:0:-40

# Send window to space N
shift + alt - 1 : yabai -m window --space 1
shift + alt - 2 : yabai -m window --space 2
shift + alt - 3 : yabai -m window --space 3
shift + alt - 4 : yabai -m window --space 4
shift + alt - 5 : yabai -m window --space 5
shift + alt - 6 : yabai -m window --space 6
shift + alt - 7 : yabai -m window --space 7
shift + alt - 8 : yabai -m window --space 8
shift + alt - 9 : yabai -m window --space 9
```
