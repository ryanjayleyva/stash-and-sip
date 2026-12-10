---
title: 'WezTerm Configuration with Vim Classic Colors'
description:
  'A WezTerm config with a Vim classic color palette, tmux-style leader
  keybindings for panes, and a fuzzy workspace switcher.'
published: 'December 10, 2026 18:36'
tags: ['wezterm', 'vim', 'colorscheme', 'lua']
---

This WezTerm configuration pairs a high-contrast Vim classic color palette with
tmux-style keybindings, so panes and workspaces can be managed without a
separate multiplexer.

- **Leader:** `Ctrl-a`, then a key within one second. Press `Ctrl-a` twice to
  send a literal `Ctrl-a` (for example, to jump to the start of a line in your
  shell).
- **Panes:** `%` and `"` split, `h`/`j`/`k`/`l` move, `z` zooms, `x` closes.
- **Resize mode:** `r`, then `h`/`j`/`k`/`l`; `Esc` or `Enter` exits.
- **Workspaces:** `:` creates, `s` opens a fuzzy switcher, `$` renames, and
  `0`–`9` jump to numbered workspaces.

```lua
local wezterm = require("wezterm")
local act = wezterm.action

local RESIZE_STEP = 5 -- Set cells per resize keypress

-- Show workspaces sorted, mark the current one
local show_workspace_switcher = wezterm.action_callback(function(window, pane)
	local current_workspace = window:active_workspace()
	local choices = {}
	local workspace_names = wezterm.mux.get_workspace_names()
	table.sort(workspace_names)

	for _, workspace_name in ipairs(workspace_names) do
		local is_current = workspace_name == current_workspace
		local text_color = is_current and "#FFFF60" or "#40FFFF"

		table.insert(choices, {
			id = workspace_name,
			label = wezterm.format({
				{ Foreground = { Color = text_color } },
				{ Attribute = { Intensity = is_current and "Bold" or "Normal" } },
				{ Text = is_current and ("● " .. workspace_name) or workspace_name },
			}),
		})
	end

	window:perform_action(
		act.InputSelector({
			title = "Workspaces",
			description = "Enter = switch, / = filter, Esc = cancel",
			fuzzy = true,
			fuzzy_description = wezterm.format({
				{ Foreground = { Color = "#80A0FF" } },
				{ Attribute = { Intensity = "Bold" } },
				{ Text = "RJ Leyva Dev Workspaces: " },
			}),
			choices = choices,
			action = wezterm.action_callback(function(inner_window, inner_pane, workspace_id)
				if workspace_id then
					inner_window:perform_action(act.SwitchToWorkspace({ name = workspace_id }), inner_pane)
				end
			end),
		}),
		pane
	)
end)

local config = {
	enable_tab_bar = false,
	font_size = 18,
	font = wezterm.font_with_fallback({ "CaskaydiaMono Nerd Font" }),
	window_background_opacity = 1,
	window_decorations = "RESIZE",
	scrollback_lines = 10000,

	inactive_pane_hsb = {
		saturation = 1.0,
		brightness = 1.0,
	},

	colors = {
		foreground = "#FFFFFF",
		background = "#000000",

		cursor_bg = "#FFFFFF",
		cursor_fg = "#000000",
		cursor_border = "#FFFFFF",
		compose_cursor = "#FF80FF",

		selection_fg = "#FFFFFF",
		selection_bg = "#404040",

		scrollbar_thumb = "#606060",
		split = "#404040",

		ansi = {
			"#000000", -- Black
			"#FFA0A0", -- Red
			"#60FF60", -- Green
			"#FFFF60", -- Yellow
			"#80A0FF", -- Blue
			"#FF80FF", -- Magenta
			"#40FFFF", -- Cyan
			"#C0C0C0", -- White
		},

		brights = {
			"#606060", -- Bright Black
			"#FFA500", -- Orange
			"#60FF60", -- Bright Green
			"#FFFF80", -- Bright Yellow
			"#80A0FF", -- Bright Blue
			"#FF80FF", -- Bright Magenta
			"#40FFFF", -- Bright Cyan
			"#FFFFFF", -- Bright White
		},
	},

	-- Set leader to Ctrl-a
	leader = {
		key = "a",
		mods = "CTRL",
		timeout_milliseconds = 1000,
	},

	keys = {
		-- Press the leader twice to send a literal Ctrl-a
		{
			key = "a",
			mods = "LEADER|CTRL",
			action = act.SendKey({ key = "a", mods = "CTRL" }),
		},

		-- Split panes
		{
			key = "%",
			mods = "LEADER",
			action = act.SplitHorizontal({ domain = "CurrentPaneDomain" }),
		},
		{
			key = '"',
			mods = "LEADER",
			action = act.SplitVertical({ domain = "CurrentPaneDomain" }),
		},

		-- Navigate panes
		{
			key = "h",
			mods = "LEADER",
			action = act.ActivatePaneDirection("Left"),
		},
		{
			key = "j",
			mods = "LEADER",
			action = act.ActivatePaneDirection("Down"),
		},
		{
			key = "k",
			mods = "LEADER",
			action = act.ActivatePaneDirection("Up"),
		},
		{
			key = "l",
			mods = "LEADER",
			action = act.ActivatePaneDirection("Right"),
		},

		-- Enter resize mode
		{
			key = "r",
			mods = "LEADER",
			action = act.ActivateKeyTable({
				name = "resize_pane",
				one_shot = false,
				timeout_milliseconds = 3000,
			}),
		},

		-- Zoom pane
		{
			key = "z",
			mods = "LEADER",
			action = act.TogglePaneZoomState,
		},

		-- Close pane
		{
			key = "x",
			mods = "LEADER",
			action = act.CloseCurrentPane({ confirm = true }),
		},

		-- Create workspace
		{
			key = ":",
			mods = "LEADER",
			action = act.PromptInputLine({
				description = "New workspace name",
				action = wezterm.action_callback(function(window, pane, new_workspace_name)
					local is_cancelled_or_empty = not new_workspace_name or new_workspace_name == ""
					if is_cancelled_or_empty then
						return
					end

					window:perform_action(act.SwitchToWorkspace({ name = new_workspace_name }), pane)
				end),
			}),
		},

		-- Switch workspaces
		{
			key = "s",
			mods = "LEADER",
			action = show_workspace_switcher,
		},

		-- Rename workspace
		{
			key = "$",
			mods = "LEADER",
			action = act.PromptInputLine({
				description = "Rename workspace",
				action = wezterm.action_callback(function(window, _, new_workspace_name)
					local is_cancelled_or_empty = not new_workspace_name or new_workspace_name == ""
					if is_cancelled_or_empty then
						return
					end

					wezterm.mux.rename_workspace(window:active_workspace(), new_workspace_name)
				end),
			}),
		},
	},

	key_tables = {
		resize_pane = {
			{ key = "h", action = act.AdjustPaneSize({ "Left", RESIZE_STEP }) },
			{ key = "j", action = act.AdjustPaneSize({ "Down", RESIZE_STEP }) },
			{ key = "k", action = act.AdjustPaneSize({ "Up", RESIZE_STEP }) },
			{ key = "l", action = act.AdjustPaneSize({ "Right", RESIZE_STEP }) },

			{ key = "Escape", action = "PopKeyTable" },
			{ key = "Enter", action = "PopKeyTable" },
		},
	},
}

-- Bind numbered workspaces 0-9
for workspace_number = 0, 9 do
	local workspace_name = tostring(workspace_number)

	table.insert(config.keys, {
		key = workspace_name,
		mods = "LEADER",
		action = act.SwitchToWorkspace({ name = workspace_name }),
	})
end

return config
```
