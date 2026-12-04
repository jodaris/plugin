set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
JODARIS_GRAPHIFY_STALE=yes sh "$case_dir/../graphify-large/fixture.sh"
