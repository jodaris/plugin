set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
sh "$case_dir/../graph-no-index/fixture.sh"

# The eval operator supplies an index from an identical synthetic fixture.
# The scaffold and the agent never generate or refresh one.
if [ -n "${JODARIS_GRAPH_FIXTURE_INDEX:-}" ]; then
  test -f "$JODARIS_GRAPH_FIXTURE_INDEX/codegraph.db"
  test ! -e .codegraph
  cp -R "$JODARIS_GRAPH_FIXTURE_INDEX" .codegraph
fi
