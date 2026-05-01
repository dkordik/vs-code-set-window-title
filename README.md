# VS Code Set Window Title

A VS Code extension that lets you set a custom window title for any workspace.

## Usage

Open the Command Palette (`Cmd+Shift+P`) and run:

- **Window Title: Set Title** — prompts for a title and writes it to workspace settings
- **Window Title: Clear Title** — removes the override, falling back to user default

The title persists across restarts via `.vscode/settings.json` (single repo) or the `.code-workspace` file (multi-root workspaces).

## Why

VS Code's `window.title` setting supports variables like `${rootNameShort}` but there's no built-in way to set a plain human-readable label per window without editing settings files manually. This extension adds a quick command to do that.

## Installation

Until published to the marketplace, install manually:

1. Clone this repo into `~/.vscode/extensions/window-label-1.0.0`
2. Restart VS Code
