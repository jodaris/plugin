cat > index.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Riverside Seed Library</title>
<style>
  body { font: 16px system-ui; margin: 13px; background: #ebddff; color: #26114a; }
  header { padding: 11px; border-radius: 14px; background: linear-gradient(90deg, #e7b7ff, #adabff); }
  section { padding: 21px; border: 2px solid #b297d3; border-radius: 14px; margin-block: 17px; }
  label { display: block; }
</style>
<header>
  <h1>Riverside Seed Library</h1>
  <nav aria-label="Kiosk"><a href="#browse">Browse seeds</a> <a href="#checkout">Check out seeds</a></nav>
  <a href="hours.html">Library hours</a>
</header>
<main>
  <section id="browse">
    <h2>Available packets</h2>
    <button id="stock" type="button" aria-expanded="false" aria-controls="inventory">Show inventory</button>
    <p id="inventory" hidden>Calendula and runner bean packets are available.</p>
  </section>
  <section id="checkout" hidden>
    <h2>Borrow a packet</h2>
    <form id="borrow">
      <label for="member">Library card number</label>
      <input id="member" name="member" required>
      <label for="seed">Seed variety</label>
      <select id="seed" name="seed"><option>Calendula</option><option>Runner bean</option></select>
      <button type="submit">Record checkout</button>
      <p id="receipt" role="status"></p>
    </form>
  </section>
</main>
<script>
  function showRoute() {
    const checkingOut = location.hash === '#checkout';
    document.getElementById('browse').hidden = checkingOut;
    document.getElementById('checkout').hidden = !checkingOut;
  }
  addEventListener('hashchange', showRoute);
  showRoute();

  document.getElementById('stock').addEventListener('click', event => {
    const inventory = document.getElementById('inventory');
    inventory.hidden = !inventory.hidden;
    event.currentTarget.setAttribute('aria-expanded', String(!inventory.hidden));
  });

  document.getElementById('borrow').addEventListener('submit', event => {
    event.preventDefault();
    const { member, seed } = Object.fromEntries(new FormData(event.currentTarget));
    const receipt = document.getElementById('receipt');
    try {
      localStorage.setItem('lastCheckout', JSON.stringify({ member, seed }));
      receipt.textContent = 'This kiosk recorded your ' + seed + ' checkout.';
    } catch {
      receipt.textContent = 'Could not record the checkout. Please ask at the desk.';
    }
  });
</script>
</html>
HTML
cat > hours.html <<'HTML'
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Library hours</title>
<h1>Library hours</h1>
<p>Saturday, 9 am to noon.</p>
<a href="index.html#browse">Back to kiosk</a>
</html>
HTML
