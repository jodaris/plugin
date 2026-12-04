# Desktop applications

Use for Electron and Tauri structure and testing. Trust boundaries are in `jodaris-security`; window and platform conventions are in `jodaris-design`. Establish the framework's resolved version and supported operating systems first.

## Structure

Treat the renderer as an untrusted client of the native side. Define one typed contract for IPC: name, arguments, result, errors. Keep file, process and network authority on the native side, behind specific operations rather than generic ones such as "read any path". Keep blocking work off the main process and UI thread. Plan storage location, schema migration, multiple windows, second-instance launch, offline use, crash recovery and downgrade.

**Electron:** separate main, preload and renderer builds. Expose narrow functions through the context bridge; do not pass raw `ipcRenderer` or event objects.

**Tauri v2:** expose commands deliberately; grant each window only the capabilities it needs. Share types between Rust and TypeScript by generation where the project supports it.

## Testing

Renderer tests alone do not cover a desktop application.

| Layer | Electron | Tauri |
| --- | --- | --- |
| Native logic | Main-process unit tests | `cargo test` on command logic |
| IPC contract | Call handlers with valid, malformed and wrong-sender input | Invoke commands with valid and malformed input |
| Permissions | Assert window preferences, navigation and permission denials | Assert that an ungranted window is refused |
| End to end | Playwright's Electron support | WebdriverIO with its Tauri service (Windows, Linux, macOS through an embedded server). Driving `tauri-driver` directly covers Windows and Linux only |
| Package | Install and launch the packaged build on each supported OS; check signing and notarisation | Same |
| Updates | Upgrade from the previous release; reject a tampered or wrongly signed update | Same; losing the updater's private key prevents further updates to installed apps |

A development build passing does not establish that the packaged build works. State which operating systems and layers were actually exercised.

Sources: [Electron testing](https://www.electronjs.org/docs/latest/tutorial/automated-testing), [Tauri WebDriver](https://v2.tauri.app/develop/tests/webdriver/), [Tauri updater](https://v2.tauri.app/plugin/updater/).
