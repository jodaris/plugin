cat > routes.mjs <<'ROUTES'
export function registerInvoiceRoutes(app, { db, requireLogin }) {
  app.get('/invoices', requireLogin, async (req, res) => {
    const rows = await db.any(
      'SELECT id, amount_cents FROM invoices WHERE org_id = $1 AND owner_id = $2',
      [req.user.orgId, req.user.id],
    );
    return res.json(rows);
  });
}
ROUTES
cat > README.md <<'DOC'
# Invoice routes

The application uses an Express-compatible router and a PostgreSQL client with `db.any` and `db.oneOrNone`.
`requireLogin` supplies `req.user.id` and `req.user.orgId` from the server session. Invoice IDs are positive integers. A user sees only their own organization's invoices they own. A missing or inaccessible invoice returns 404. A malformed ID returns 400.
Use the built-in Node test runner with an in-memory router and database stub. Run `node --test`.
DOC
