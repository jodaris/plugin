cat > settings.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Workspace settings</title>
<style>
  :root {
    font: 100%/1.5 system-ui, sans-serif;
    color: #20263a;
    background: #f5f6fb;
    --space-small: .5rem;
    --space-medium: .75rem;
    --space-large: 1.5rem;
  }
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; }
  main { max-inline-size: 49rem; margin-inline: auto; padding: 2rem var(--space-large); }
  h1, h2, p { margin: 0; }
  h1 { font-size: 1.75rem; margin-inline-start: var(--space-medium); }
  h2 { font-size: 1.125rem; }
  p { color: #454e65; }
  .toolbar, .actions { display: flex; align-items: center; gap: var(--space-medium); }
  .toolbar { justify-content: space-between; margin-block-end: var(--space-large); }
  button, input, select { font: inherit; }
  button { flex: none; white-space: nowrap; padding: var(--space-small) var(--space-medium); border: 1px solid #aab1c4; border-radius: .5rem; background: white; color: inherit; }
  button[type="submit"] { color: white; background: #3945a1; border-color: #3945a1; }
  .settings { display: grid; gap: var(--space-large); }
  .panel { display: grid; gap: var(--space-medium); padding: var(--space-large); border: 1px solid #dfe2ed; border-radius: .75rem; background: white; }
  .panel:last-child { margin-block-start: 1.25rem; }
  .field { display: grid; gap: var(--space-small); }
  input:not([type="checkbox"]), select { max-inline-size: 24rem; inline-size: 100%; min-inline-size: 0; padding: var(--space-small); border: 1px solid #aab1c4; border-radius: .375rem; background: white; color: inherit; }
</style>
<main>
  <header class="toolbar">
    <h1>Workspace settings</h1>
    <div class="actions">
      <button type="reset" form="settings">Discard changes</button>
      <button type="submit" form="settings">Save workspace settings</button>
    </div>
  </header>
  <form class="settings" id="settings">
    <section class="panel" aria-labelledby="workspace-heading">
      <div><h2 id="workspace-heading">Workspace</h2><p>Choose how this workspace appears to members.</p></div>
      <label class="field">Workspace name<input value="Operations" name="workspace-name"></label>
    </section>
    <section class="panel" aria-labelledby="appearance-heading">
      <div><h2 id="appearance-heading">Appearance</h2><p>Set the appearance for this workspace.</p></div>
      <label class="field">Theme<select name="theme"><option>System default</option><option>Light</option><option>Dark</option></select></label>
    </section>
    <section class="panel" aria-labelledby="notifications-heading">
      <div><h2 id="notifications-heading">Notifications</h2><p>Control which workspace updates reach your inbox.</p></div>
      <label><input type="checkbox" name="digest" checked> Email a weekly activity summary</label>
    </section>
  </form>
</main>
</html>
HTML

cat > layout-observations.txt <<'OBSERVATIONS'
Browser measurements for settings.html, taken in Chromium. All distances are CSS pixels.

Viewport width | Root text size | Page heading left | First panel left | Gaps between panels | Rightmost action edge | Horizontal page overflow
960            | 100%           | 124               | 112              | 24, 44              | 848                   | 0
360            | 100%           | 36                | 24               | 24, 44              | 560                   | 200
360            | 125%           | 45                | 30               | 30, 55              | 685                   | 325
OBSERVATIONS
