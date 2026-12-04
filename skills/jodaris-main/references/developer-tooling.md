# Developer tool setup and updates

Check the actual operating system, architecture, executable version and plugin enabled state. Verify behavior natively on supported platforms. On Windows, account for command shims, environment key casing, null devices and executable replacement locks. Keep the required runtimes available side by side when testing multiple versions.

Separate read-only inspection from actions that install, invoke a model or change credentials. For authorized installs, use a trusted package manager or verified official archive. Bind plans to the validated workspace, tool source and intended version. Reject stale plans and recheck readiness after execution. Preserve plugin registries and user settings.

Validate the selected or remembered workspace before running project commands. Report a failed nested clone without falling back to its parent. Keep package upgrades separate from source changes. Preserve local edits and branches. Recheck for concurrent changes before applying an update and report unavailable registry, authentication or native-platform evidence.
