# Greenfield delivery

Identify the user's first useful task and the constraints that matter, such as deployment, accessibility, available runtimes and who will maintain the app. Follow any approved project standards. When several stacks fit the request, choose a supported option that fits those constraints and explain the consequential choice briefly. Use an official scaffold where it helps and is authorized.

Build one runnable path through the relevant layers first. Use representative data and connect real persistence or identity when required by the brief. Add the project's available lint, type and test checks early. Keep credentials out of the repository and include placeholder environment variable names where configuration is needed. Add CI when the repository's host and delivery requirements call for it.

Exercise each working slice through its normal entry point before extending it. Preserve a recoverable state. Commit a checkpoint only with authorization. Keep test and type failures visible. Label stubs, placeholder identity, disabled checks and unavailable dependencies explicitly.

Finish with plain instructions to run the app, try the delivered flow and identify what remains unfinished or unverified.
