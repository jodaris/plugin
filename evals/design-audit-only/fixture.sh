cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Canal exhibits</title>
<style>
  body { background: #fff; color: #252131; font: 16px system-ui; margin: 0; }
  main { max-width: 42rem; margin: auto; padding: 24px; }
  h1 { color: #f0e9f7; }
  a:focus, input:focus { outline: none; }
  .card { padding: 12px; border: 1px solid #aaa; border-radius: 20px; }
  .stat { padding: 12px; border: 1px solid #aaa; border-radius: 20px; }
</style>
<main>
  <h1>Welcome to your hub</h1>
  <nav aria-label="Exhibits"><a href="#locks">✨ Lock gallery</a></nav>
  <section id="locks" class="card">
    <h2>Lock gallery</h2>
    <p class="stat">18 lock models</p>
    <p class="stat">7 scale drawings</p>
    <label for="search">Search the collection</label>
    <input type="search" id="search">
  </section>
</main>
</html>
HTML
cat > prior-audit.md <<'MARKDOWN'
# Prior audit of the Lock gallery page

- A1. The page heading has very low contrast against the white background.
- A2. The search field has no accessible label.
- A3. At 200% zoom in Safari, keyboard focus moves outside the visible area when entering the search field.
MARKDOWN
