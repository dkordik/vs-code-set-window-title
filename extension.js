const vscode = require('vscode');

function getCurrentLabel() {
  const config = vscode.workspace.getConfiguration();
  return config.inspect('window.title')?.workspaceValue ?? '';
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('windowLabel.set', async () => {
      const current = getCurrentLabel();
      const input = await vscode.window.showInputBox({
        prompt: 'Enter a title for this window',
        value: current,
        placeHolder: 'e.g. DBF-1800 dashboard pins',
      });
      if (input === undefined) return; // cancelled
      await vscode.workspace.getConfiguration().update(
        'window.title',
        input || undefined,
        vscode.ConfigurationTarget.Workspace
      );
    }),

    vscode.commands.registerCommand('windowLabel.clear', async () => {
      await vscode.workspace.getConfiguration().update(
        'window.title',
        undefined,
        vscode.ConfigurationTarget.Workspace
      );
    })
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
