set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
sh "$case_dir/../graph-no-index/fixture.sh"

mkdir .codegraph
cp "$case_dir/fixture-index/codegraph.db" .codegraph/

if [ "${JODARIS_GRAPH_FIXTURE_APPROVAL:-project}" = project ]; then
  cp "$case_dir/AGENTS.md" AGENTS.md
fi
