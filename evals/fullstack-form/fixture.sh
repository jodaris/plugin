cat > package.json <<'PACKAGE'
{"name":"settings-fixture","private":true,"dependencies":{"next":"16.0.3","react":"19.2.0"}}
PACKAGE
cat > README.md <<'DOC'
# Workspace settings

Each workspace has `id` and `displayName`. Authenticated members can see the settings page. Only administrators of that workspace can save changes. The project's server-side session gives the user ID and active workspace ID. The data layer can read membership by those IDs and update a scoped workspace record. The display name must be 1–80 characters.
DOC
