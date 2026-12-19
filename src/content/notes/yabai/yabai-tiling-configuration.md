---
title: 'Yabai Tiling Configuration'
description:
  'A custom Yabai configuration for managing window layouts, spacing, mouse
  interactions, and application-specific tiling rules on macOS.'
published: 'December 19, 2026 4:28'
tags: ['macOS', 'yabai', 'window-management', 'tiling-window-manager']
---

```
# Set layout
yabai -m config layout bsp
yabai -m config window_placement second_child

# Set padding and gaps
yabai -m config top_padding 12
yabai -m config bottom_padding 12
yabai -m config left_padding 12
yabai -m config right_padding 12
yabai -m config window_gap 12

# Set mouse behavior
yabai -m config mouse_follows_focus off
yabai -m config mouse_modifier alt
yabai -m config mouse_action1 move
yabai -m config mouse_action2 resize
yabai -m config mouse_drop_action swap

# Manage off apps
yabai -m rule --add app="^System Settings$" manage=off
yabai -m rule --add app="^Calculator$" manage=off
yabai -m rule --add app="^Notes$" manage=off
yabai -m rule --add app="^App Store$" manage=off
yabai -m rule --add app="^Finder$" manage=off
yabai -m rule --add app="^Safari$" manage=off
yabai -m rule --add app="^Mail$" manage=off
yabai -m rule --add app="^Messages$" manage=off
yabai -m rule --add app="^FaceTime$" manage=off
yabai -m rule --add app="^Maps$" manage=off
yabai -m rule --add app="^Photos$" manage=off
yabai -m rule --add app="^Calendar$" manage=off
yabai -m rule --add app="^Contacts$" manage=off
yabai -m rule --add app="^Reminders$" manage=off
yabai -m rule --add app="^Music$" manage=off
yabai -m rule --add app="^TV$" manage=off
yabai -m rule --add app="^Podcasts$" manage=off
yabai -m rule --add app="^Books$" manage=off
yabai -m rule --add app="^Stocks$" manage=off
yabai -m rule --add app="^Weather$" manage=off
yabai -m rule --add app="^Clock$" manage=off
yabai -m rule --add app="^Freeform$" manage=off
yabai -m rule --add app="^Journal$" manage=off
yabai -m rule --add app="^Shortcuts$" manage=off
yabai -m rule --add app="^Voice Memos$" manage=off
yabai -m rule --add app="^Preview$" manage=off
yabai -m rule --add app="^TextEdit$" manage=off
yabai -m rule --add app="^Terminal$" manage=off
yabai -m rule --add app="^Activity Monitor$" manage=off
yabai -m rule --add app="^Font Book$" manage=off
yabai -m rule --add app="^Photo Booth$" manage=off
yabai -m rule --add app="^Image Capture$" manage=off
yabai -m rule --add app="^Dictionary$" manage=off
yabai -m rule --add app="^Home$" manage=off
yabai -m rule --add app="^Passwords$" manage=off
yabai -m rule --add app="^Find My$" manage=off
yabai -m rule --add app="^Finder$" manage=off
yabai -m rule --add app="^Siri$" manage=off
yabai -m rule --add app="^Automator$" manage=off
yabai -m rule --add app="^Script Editor$" manage=off
yabai -m rule --add app="^Console$" manage=off
yabai -m rule --add app="^Disk Utility$" manage=off
yabai -m rule --add app="^Keychain Access$" manage=off
yabai -m rule --add app="^System Information$" manage=off
yabai -m rule --add app="^Screenshot$" manage=off
yabai -m rule --add app="^QuickTime Player$" manage=off
yabai -m rule --add app="^Archive Utility$" manage=off
yabai -m rule --add app="^Migration Assistant$" manage=off
yabai -m rule --add app="^Bluetooth File Exchange$" manage=off
yabai -m rule --add app="^ColorSync Utility$" manage=off
yabai -m rule --add app="^Digital Color Meter$" manage=off
yabai -m rule --add app="^Grapher$" manage=off
yabai -m rule --add app="^VoiceOver Utility$" manage=off
yabai -m rule --add app="^Stickies$" manage=off
yabai -m rule --add app="^Chess$" manage=off
yabai -m rule --add app="^Mission Control$" manage=off
yabai -m rule --add app="^Launchpad$" manage=off
yabai -m rule --add app="^Time Machine$" manage=off
yabai -m rule --add app="^Boot Camp Assistant$" manage=off
yabai -m rule --add app="^Screen Sharing$" manage=off
yabai -m rule --add app="^Print Center$" manage=off
yabai -m rule --add app="^Directory Utility$" manage=off
yabai -m rule --add app="^Audio MIDI Setup$" manage=off
yabai -m rule --add app="^Feedback Assistant$" manage=off
yabai -m rule --add app="^iPhone Mirroring$" manage=off
yabai -m rule --add app="^Games$" manage=off
yabai -m rule --add app="^Tips$" manage=off
yabai -m rule --add app="^Raycast$" manage=off
yabai -m rule --add app="^Claude" manage=off
```
