# VS Code Set Window Title

A VS Code extension that lets you set a custom window title for any workspace.

## Usage

Open the Command Palette (`Cmd+Shift+P`) and run:

- **Window Title: Set Title** — prompts for a title and writes it to workspace settings
- **Window Title: Clear Title** — removes the override, falling back to user default

The title persists across restarts via `.vscode/settings.json` (single repo) or the `.code-workspace` file (multi-root workspaces).

## Why

In the agentic coding age of many parallel workstreams, I've been having trouble keeping track of which window is which, especially when I have multiple different pieces of work in motion for the same project/repo. I've tried populating `window.title` with fancy dynamic variables, like my branch names, repo names, and workspace names. But I've realized that all I really want to do is name the window myself. 

<img width="498" height="105" alt="image" src="https://github.com/user-attachments/assets/3d672e2e-332e-4fb7-9619-2e92192367c2" />


## Installation

Until published to the marketplace, install manually:

1. Clone this repo into `~/.vscode/extensions/window-label-1.0.0`
2. Restart VS Code
