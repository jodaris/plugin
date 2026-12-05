cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Thread &amp; Board collection slip</title>
<style>
  body { margin: 0; background: #f7f2e8; color: #2b271f; font: 1rem/1.6 Georgia, serif; }
  main { max-width: 36rem; margin-inline: auto; padding: 32px 20px; overflow-wrap: anywhere; }
  main::before { display: block; width: 60px; content: ""; border-top: 3px dashed #793d26; }
  h1 { margin-block: 16px 8px; line-height: 1.15; }
  dl { margin-block: 24px; border-block: 1px solid #846650; padding-block: 12px; }
  dt { font-weight: bold; }
  dd { margin: 0 0 8px; }
  dd:last-child { margin-bottom: 0; }
  .number { font-variant-numeric: tabular-nums; }
  a { display: inline-block; padding-block: 8px; color: #693520; }
  a:focus-visible { outline: 2px solid #693520; outline-offset: 4px; }
</style>
<main>
  <h1>Collect your bound atlas</h1>
  <p>Thread &amp; Board · Slip <span class="number">TB-0248</span></p>
  <dl>
    <dt>Volume</dt><dd>Coastal survey atlas, sewn linen binding</dd>
    <dt>Pickup window</dt><dd>Saturday, <span class="number">10:00–14:00</span></dd>
    <dt>Collection point</dt><dd>Binding bench, rear studio entrance</dd>
  </dl>
  <a href="directions.html">Directions to the binding bench</a>
</main>
</html>
HTML
cat > directions.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Directions to the binding bench</title>
<main>
  <h1>Directions to the binding bench</h1>
  <p>Enter the courtyard from Reed Lane. The rear studio entrance is beside the loading ramp.</p>
  <a href="index.html">Back to the collection slip</a>
</main>
</html>
HTML
