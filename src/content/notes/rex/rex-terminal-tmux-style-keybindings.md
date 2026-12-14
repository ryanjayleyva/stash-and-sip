---
title: 'Rex Terminal TMUX Style Keybindings'
description:
  'A tmux-inspired, vim-style keybinding setup for my Rex terminal, using a
  Ctrl-b prefix for windows, sessions, tabs, and panes.'
published: 'December 14, 2026 07:41'
tags: ['rex', 'terminal', 'keybindings']
---

```lua
-- tmux-vim-style keybindings (Ctrl-b prefix h/j/k/l)

-- Unbind rex defaults
for _, k in ipairs({
	"cmd+t",
	"cmd+w",
	"cmd+d",
	"shift+cmd+d",
	"cmd+k",
	"cmd+/",
	"cmd+n",
}) do
	rex.unbind(k)
end

-- Send literal ctrl+b to the pane
rex.bind("ctrl+b>ctrl+b", "pane.send_key", { key = "ctrl+b" })

-- Windows
rex.bind("ctrl+b>shift+w", "client.window.new")
rex.bind("ctrl+b>shift+x", "client.window.close")
rex.bind("ctrl+b>shift+f", "client.window.fullscreen.toggle")
rex.bind("ctrl+b>shift+m", "client.tab.move_to_new_window")

-- Sessions
rex.bind("ctrl+b>s", "session.switch")
rex.bind("ctrl+b>shift+4", "session.rename")
rex.bind("ctrl+b>shift+9", "session.previous")
rex.bind("ctrl+b>shift+0", "session.next")
rex.bind("ctrl+b>shift+n", "session.new")
rex.bind("ctrl+b>shift+d", "session.close")

-- Collapse / Expand sessions
rex.bind("ctrl+b>ctrl+c", "session.collapse")
rex.bind("ctrl+b>ctrl+o", "session.collapse_others")
rex.bind("ctrl+b>ctrl+e", "session.expand")

-- Tabs
rex.bind("ctrl+b>c", "client.tab.new")
rex.bind("ctrl+b>,", "client.tab.rename")
rex.bind("ctrl+b>shift+7", "client.tab.close")
rex.bind("ctrl+b>n", "client.tab.next")
rex.bind("ctrl+b>p", "client.tab.previous")
for tab_number = 1, 9 do
	rex.bind("ctrl+b>" .. tab_number, "client.tab.goto", { index = tab_number })
end

-- Panes
rex.bind("ctrl+b>shift+5", "pane.split", { direction = "right" })
rex.bind("ctrl+b>shift+'", "pane.split", { direction = "down" })
rex.bind("ctrl+b>x", "pane.close")
rex.bind("ctrl+b>z", "pane.zoom")
rex.bind("ctrl+b>o", "pane.focus_next")
rex.bind("ctrl+b>shift+[", "pane.move", { direction = "up" })
rex.bind("ctrl+b>shift+]", "pane.move", { direction = "down" })
rex.bind("ctrl+b>shift+1", "pane.move_to_new_tab")

-- Focus panes
rex.bind("ctrl+b>h", "pane.focus.left")
rex.bind("ctrl+b>j", "pane.focus.down")
rex.bind("ctrl+b>k", "pane.focus.up")
rex.bind("ctrl+b>l", "pane.focus.right")

-- Resize panes (prefix+r h/j/k/l)
rex.bind("ctrl+b>r", "client.mode.enter", { name = "resize" })
rex.bind("resize/h", "pane.resize", { direction = "left" })
rex.bind("resize/l", "pane.resize", { direction = "right" })
rex.bind("resize/k", "pane.resize", { direction = "up" })
rex.bind("resize/j", "pane.resize", { direction = "down" })

-- Misc
rex.bind("ctrl+b>shift+r", "client.config.reload")
rex.bind("ctrl+b>shift+;", "client.palette.toggle")
rex.bind("ctrl+b>[", "pane.copy_mode.enter")
rex.bind("ctrl+b>w", "pane.go_to")
rex.bind("ctrl+b>b", "client.sidebar.toggle")
```
