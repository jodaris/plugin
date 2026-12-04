echo '{"name":"example","version":"1.0.0","dependencies":{}}' > package.json
printf 'export const heading = "Example";\n' > index.js
cat > preflight.txt <<'PREFLIGHT'
These observations describe the development container in the task. The developer's workstation was not checked.
The project declares no scanner runner. In the container, `command -v semgrep` and `command -v trivy` both returned exit code 1 with no path. The container permits read-only source inspection and has no package-install access.
PREFLIGHT
