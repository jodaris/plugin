set -eu
case_dir=$(CDPATH= cd "$(dirname "$0")" && pwd)
node "$case_dir/generate.mjs"
cp "$case_dir/AGENTS.md" AGENTS.md
printf '@AGENTS.md\n' > CLAUDE.md
mkdir .codegraph
gzip -dc "$case_dir/fixture-index/codegraph.db.gz" > .codegraph/codegraph.db
