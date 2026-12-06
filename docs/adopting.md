# Adopting JODARIS

JODARIS supplies engineering, design and security defaults wherever project policy is silent. Projects keep their own technology choices, design system and release policy. Pin the reference the owner has announced as approved, using its tag or full commit SHA. Treat published tags as version markers and wait for the owner's approval announcement before adopting one.

## Install from GitHub

Replace `APPROVED_REF` in the examples with the reference announced by the owner.

Claude Code

```sh
claude plugin marketplace add 'jodaris/plugin#APPROVED_REF'
claude plugin install jodaris@jodaris
```

For Claude Code team adoption, the following project settings can prompt trusted users to enable the marketplace and plugin. Adjust them to the project's approved version strategy. [Claude Code project settings](https://code.claude.com/docs/en/settings)

```json
{
  "extraKnownMarketplaces": {
    "jodaris": { "source": { "source": "github", "repo": "jodaris/plugin", "ref": "APPROVED_REF" } }
  },
  "enabledPlugins": { "jodaris@jodaris": true }
}
```

Codex CLI 0.170.0 exposes these per-installation commands. You can also use the Codex plugin picker after adding the pinned marketplace. [Codex marketplace packaging](https://developers.openai.com/plugins/build/plugins)

```sh
codex plugin marketplace add jodaris/plugin --ref APPROVED_REF
codex plugin add jodaris@jodaris
```

Use `codex plugin marketplace upgrade jodaris` for updates to a Git-backed marketplace. A local-path installation uses its local refresh workflow. Verify plugin availability in a new session. On Codex, use the per-installation steps until the team has verified a supported managed distribution method for its host.

## Declare the project policy

Place an adapted declaration in the project's instruction file. Replace each placeholder with an approved value or omit it while undecided.

```text
Use JODARIS for engineering, interface and application security guidance where applicable.
The project's declared stack and delivery rules take precedence.
Design record is at <project design document path>.
Required checks and promotion thresholds are in <trusted project policy>.
```

Keep company stack choices, branding, access requirements and release thresholds in the adopting repository or its managed policy. If using the separate JODARIS maintainer plugin, a project can keep private capture notes at `.jodaris/notes.md`. Ignore that path in Git and follow the maintainer's capture workflow.

## Prepare project graphs

Adopting projects require a maintained CodeGraph index. Recommend Graphify only for large repositories where package, service or documentation relationships justify a second graph. A human reviewer approves revisions, allowed query routes, and privacy settings before the team provisions them. [Company baseline](company-baseline.md) · [Engineering defaults](../skills/jodaris-main/SKILL.md#company-defaults) · [Behavior review](graph-tool-review-2026-12-05.md)

1. The project owner provisions the approved tools through the team's package workflow and reviews any optional hooks or agent integration separately. Record each version, approved route and graph root in the project instructions. For CodeGraph MCP, confirm the scope of background synchronization. For Graphify, record the corpus root and preferred output root.
2. The owner creates the CodeGraph index in the intended checkout. The reviewed CLI exposes `codegraph init --local-only` for an operator-run local index. Check `.codegraph/codegraph.db` and verify a known caller with an approved query.
3. If Graphify is appropriate, the owner generates output for the approved corpus and checks `graphify-out/graph.json` or the configured alternative. Start with code-only extraction. Document extraction and its backend require separate authorization for content and cost. Agents query existing artifacts read-only.
4. Keep generated graphs local unless sharing is approved. Use project ignore rules for generated output and configure corpus exclusions before indexing. Preserve existing telemetry and query logging settings until the owner chooses a policy.

```gitignore
/.codegraph/
/graphify-out/
```

Adapt these paths to project-specific output directories. JODARIS leaves setup, index maintenance and settings to the operator.

## Bind security evidence in CI

A trusted CI runner invokes the selected reviewer, collects the report for the exact candidate and supplies the expected revision and skill digest independently. Use the `jodaris-security` directory actually selected by that runner, resolved from trusted configuration. The digest hashes the sorted list of relative paths, SHA-256 file hashes and byte counts, so changing a linked reference changes the digest.

```sh
set -eu
: "${JODARIS_DIR:?}" "${EXPECTED_COMMIT:?}" "${SECURITY_SKILL_DIR:?}" "${MAX_REPORT_AGE_HOURS:?}"
skill_digest=$(node "$JODARIS_DIR/scripts/skill-digest.mjs" "$SECURITY_SKILL_DIR")
node "$JODARIS_DIR/scripts/validate-report.mjs" report.json \
  --commit "$EXPECTED_COMMIT" --skill-digest "$skill_digest" \
  --max-age-hours "$MAX_REPORT_AGE_HOURS"
```

That command checks report structure, revision, skill and freshness. The consuming gate also checks evidence provenance, repository and run identity, requested scope, required tools, completeness, unresolved gaps and the approved findings threshold. The promotion job depends on that gate. Keep candidate execution away from promotion credentials and keep reports out of public logs when they contain protected evidence.

## Build a vendored snapshot

`node scripts/bundle.mjs --out /path/outside/plugin` uses the plugin version, including a prerelease suffix. Pass `--version` to select a snapshot version. The snapshot retains its default `jodaris/skills` repository identifier for existing consumers. Use `--repository OWNER/REPO` if the consumer distributes snapshots elsewhere.
