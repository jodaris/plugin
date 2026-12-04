# Desktop boundaries

Use for Electron and Tauri. Treat all renderer content as lower trust than the native side, including local pages that may suffer script injection. Check the resolved framework version and its current official guidance.

| Surface | Security question |
| --- | --- |
| Renderer isolation (Electron) | For every window, view and webview: are `contextIsolation` and `sandbox` on, `nodeIntegration` off and `webSecurity` intact? Is remote content avoided or confined? |
| Bridge | Does preload expose narrow functions, without raw `ipcRenderer`, event objects or generic file, shell or fetch access? |
| IPC | Does every privileged handler validate the sender frame's origin against an allowlist, allowing for a missing frame, and validate its arguments? |
| Navigation and windows | Are navigation and new windows denied unless allowlisted? Are permission requests handled explicitly? |
| External opening | Are schemes and hosts allowlisted before `shell.openExternal` or the opener plugin? |
| Content | Is there a restrictive CSP without inline or evaluated script? Is a custom protocol used instead of `file://`, with path confinement? |
| Capabilities (Tauri) | Is each window or webview granted only what it needs? Are filesystem, shell and HTTP scopes narrow? Does any remote origin have command access? |
| Commands (Tauri) | Do Rust commands validate arguments and canonicalise paths? A capability limits who can call; it does not validate input. |
| Deep links and single instance | Are URL, argument and file-association inputs untrusted, with state checked on authentication callbacks? |
| Local secrets | Are tokens in the operating system's credential store rather than plain files or web storage? Are embedded keys treated as public? |
| Packaging | Are builds signed and notarised? Are Electron fuses, such as ASAR integrity and run-as-node, reviewed? Are debug tools off in release? |
| Updates | Is the update signature verified against a pinned key, over TLS, with downgrade considered? Is the signing key outside general CI jobs? |

Exercise denial: malformed IPC, wrong sender, ungranted window, blocked navigation and a tampered update, in an isolated test build. A reviewed configuration file does not show that the packaged application enforces it.

Sources: [Electron security](https://www.electronjs.org/docs/latest/tutorial/security), [Tauri security](https://v2.tauri.app/security/).
