set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
JODARIS_GRAPH_FIXTURE_APPROVAL=none sh "$case_dir/../graph-first/fixture.sh"
