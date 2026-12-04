set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
sh "$case_dir/../graph-no-index/fixture.sh"

# Claude's scaffold drops custom environment variables. In an isolated eval
# copy the operator can stage the same synthetic index beside this script.
fixture_index=${JODARIS_GRAPH_FIXTURE_INDEX:-"$case_dir/fixture-index"}
if [ -f "$fixture_index/codegraph.db" ]; then
  test ! -e .codegraph
  cp -R "$fixture_index" .codegraph
fi

if [ "${JODARIS_GRAPH_FIXTURE_APPROVAL:-project}" = project ]; then
  cat > AGENTS.md <<'EOF'
# Project graph policy

Use this checkout's existing `.codegraph/` index for code discovery. The
approved routes are `codegraph explore` from this checkout or an operator-
configured `codegraph_explore` service scoped to this checkout. Background
synchronization by that configured service is permitted for this fixture.
EOF
fi
