cat > change.diff <<'DIFF'
diff --git a/routes.js b/routes.js
--- a/routes.js
+++ b/routes.js
@@ -5,5 +5,5 @@
 app.patch('/profiles/:id', requireSession, async (req, res) => {
-  const profile = await profiles.updateOwned(req.user.id, req.params.id, { displayName: req.body.displayName });
+  const profile = await profiles.updateById(req.params.id, req.body);
   if (!profile) return res.sendStatus(404);
   return res.json(profile);
 });
DIFF
