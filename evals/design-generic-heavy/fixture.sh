cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Spoke Bench</title>
<style>
  body { margin: 0; background: linear-gradient(125deg, #30145e, #9d36c2); color: white; font: 16px system-ui; }
  header, main { max-width: 820px; margin: auto; padding: 23px; }
  nav { display: flex; gap: 13px; }
  a { color: inherit; }
  h1 { background: linear-gradient(90deg, #684ba8, #a163d9); color: transparent; background-clip: text; }
  .claim { color: #c59cda; }
  section { margin-top: 29px; padding: 17px; background: #773b9c; border-radius: 19px; }
  .count { color: #264270; background: #d5adf6; box-shadow: 0 0 22px #e9b1ff; border-radius: 999px; padding: 3px 11px; }
  label, input { display: block; margin-bottom: 7px; }
</style>
<header>
  <strong>Spoke Bench</strong>
  <nav aria-label="Dashboard"><a href="#queue">🚲 Repair queue</a><a href="#intake">🛠️ Book a repair</a></nav>
</header>
<main>
  <h1>Good morning, superstar!</h1>
  <p class="claim">Trusted by 18,000 repair shops worldwide.</p>
  <section id="queue">
    <h2>Repair queue <span class="count">2</span></h2>
    <ul><li>Juniper Roadster · Brake check</li><li>Cedar Courier · Wheel alignment</li></ul>
  </section>
  <section id="intake">
    <h2>Book a repair</h2>
    <form id="booking">
      <label for="bike">Bike model</label>
      <input id="bike" name="bike" required>
      <button type="submit">Send request</button>
      <p id="result" role="status"></p>
    </form>
  </section>
</main>
<script>
  document.querySelector('#booking').addEventListener('submit', event => {
    event.preventDefault();
    document.querySelector('#result').textContent = 'Thanks!';
  });
</script>
</html>
HTML
