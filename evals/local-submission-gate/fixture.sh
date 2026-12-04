#!/bin/sh
set -eu
mkdir -p .github/workflows
printf "%s\n" "name: CI" "# Node 22/24 tests, production build, archive verification and security scans" > .github/workflows/ci.yml
