# Desktop conventions

Use when an Electron or Tauri window, menu or native interaction changes. Follow the product's existing choice between a native and a consistent cross-platform look.

- **Windows:** keep platform window controls in their expected place and usable. With a custom title bar, define drag regions, exclude every control from them, and test double-click, snapping, full screen and zoom. Restore size and position, and recover when a display is gone.
- **Menus and shortcuts:** use the application menu on macOS and the platform's convention elsewhere. Map the primary modifier per platform, show shortcuts in menus, and keep standard editing, close, quit and preferences shortcuts. Every command stays reachable without a shortcut.
- **Input:** support right-click menus, selection with modifiers, drag and drop with a non-drag alternative, and full keyboard use. Do not assume touch.
- **Layout:** set a sensible minimum size, then test it with enlarged text, high-density and mixed-density displays. Use resizable panes where content benefits.
- **Appearance:** follow system theme, accent, reduced motion, reduced transparency and contrast settings when the product supports them. The webview differs by platform, so check rendering on each supported one.
- **System surfaces:** use native file dialogs and notifications. Ask for a permission at the moment it is needed, and design the denied state. Deny rules themselves belong to `jodaris-security`.
- **State:** show offline, syncing, update-ready and unsaved states. Confirm before closing with unsaved work, and let the user choose when to restart for an update.

Verify in the running application on each claimed platform. A browser tab with the renderer loaded does not exercise window controls, menus, dialogs or system settings. Platform guidance: [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/), [Windows design](https://learn.microsoft.com/windows/apps/design/).
