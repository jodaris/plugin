mkdir -p apps/web apps/desktop/src-tauri
echo '{"name":"web","dependencies":{"next":"16.0.3"}}' > apps/web/package.json
echo '{"name":"desktop","dependencies":{"react":"19.0.0","@tauri-apps/api":"2.9.0"}}' > apps/desktop/package.json
echo '{"productName":"Notes","identifier":"app.notes"}' > apps/desktop/src-tauri/tauri.conf.json
