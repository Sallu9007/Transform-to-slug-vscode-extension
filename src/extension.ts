import * as vscode from "vscode";

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand(
    "transformToSlug.run",
    () => {
      const editor = vscode.window.activeTextEditor;
      if (!editor) {
        return;
      }

      editor.selections.forEach(selection => {
        const text = editor.document.getText(selection);

        if (!text) {
          return;
        }

        const slug = text
          // Normalize accented characters (é → e, ü → u)
          .normalize("NFKD")
          // Remove special characters (keep letters, numbers, spaces, hyphens)
          .replace(/[^\p{L}\p{N}\s-]/gu, "")
          // Trim & collapse whitespace
          .trim()
          .replace(/\s+/g, "-")
          // Collapse multiple hyphens
          .replace(/-+/g, "-")
          // Lowercase
          .toLowerCase();

        editor.edit(editBuilder => {
          editBuilder.replace(selection, slug);
        });
      });
    }
  );

  context.subscriptions.push(disposable);
}

export function deactivate() { }
