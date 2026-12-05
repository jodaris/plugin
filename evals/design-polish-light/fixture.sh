cat > DESIGN.md <<'MARKDOWN'
# Estuary Ferry

The thin masthead gradient echoes a channel buoy moving from deep blue water into green shallows. It is the route board's brand mark. In the board use the 4 px spacing scale and plain, legible status text.
MARKDOWN
cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Estuary Ferry departures</title>
<style>
  body { color: #102d34; background: #f2f8f6; font: 16px system-ui; margin: 0; }
  header { border-top: 6px solid transparent; border-image: linear-gradient(90deg, #155a89, #2a8a62) 1; }
  .wrap { max-width: 40rem; padding: 16px; margin-inline: auto; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { display: flex; flex-wrap: wrap; align-items: baseline; gap: 13px; border-block-end: 1px solid #95a9a4; padding-block: 12px; }
  time { font-variant-numeric: tabular-nums; }
  .boarding { padding: 4px 8px; color: #123a2c; border-radius: 999px; background: #bceccd; box-shadow: 0 0 14px #60ed93; }
</style>
<header><div class="wrap">Estuary Ferry</div></header>
<main class="wrap">
  <h1>Departures from Foundry Pier</h1>
  <ul>
    <li><time datetime="14:20">14:20</time> South Bank <span class="boarding">Boarding</span></li>
    <li><time datetime="15:00">15:00</time> Saltmarsh Landing <span>On time</span></li>
  </ul>
</main>
</html>
HTML
