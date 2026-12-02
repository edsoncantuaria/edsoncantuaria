#!/bin/sh
# Tests for ../check-readme.sh. Run: sh docs/repo-template/test/check-readme.test.sh
set -u
here=$(cd "$(dirname "$0")" && pwd)
check="$here/../check-readme.sh"
fx="$here/fixtures"
tmp=$(mktemp -d) || exit 1
trap 'rm -rf "$tmp"' EXIT
mkdir -p "$tmp/case"
cp -r "$fx/assets" "$tmp/assets"

pass=0; failed=0
ok()  { pass=$((pass + 1)); echo "ok   - $1"; }
bad() { failed=$((failed + 1)); echo "FAIL - $1"; }

# expect_pass NAME README [args]
expect_pass() {
  name=$1; shift
  out=$(sh "$check" "$@" 2>&1); rc=$?
  if [ "$rc" -eq 0 ]; then ok "$name"; else bad "$name (rc=$rc): $out"; fi
}
# expect_fail NAME EXPECTED_MESSAGE README [args]
expect_fail() {
  name=$1; msg=$2; shift 2
  out=$(sh "$check" "$@" 2>&1); rc=$?
  if [ "$rc" -eq 1 ] && printf '%s' "$out" | grep -Fq "$msg"; then ok "$name"
  else bad "$name (rc=$rc, wanted '$msg'): $out"; fi
}
# mutate NAME SED_EXPR: derive a broken README from the good one
mutate() { sed "$2" "$fx/good/README.md" > "$tmp/case/README.md"; }

expect_pass "good README (en)" "$fx/good/README.md"
expect_pass "good README (pt-BR)" --lang pt-BR "$fx/good-pt/README.md"

mutate x '/^## What it is not/,/^$/d;/^Not a linguistic/d'
expect_fail "missing 'What it is not'" "missing section: What it is not" "$tmp/case/README.md"

mutate x '/^## How to test/d'
expect_fail "missing 'How to test'" "missing section: How to test" "$tmp/case/README.md"

mutate x 's/^Plain shell: no dependency to install\./TODO explain the choice./'
expect_fail "TODO marker" "unfinished marker" "$tmp/case/README.md"

mutate x 's/sample-tool/PROJECT/'
expect_fail "PROJECT placeholder" "template placeholder" "$tmp/case/README.md"

mutate x 's/^<h1>sample-tool<\/h1>/<!-- hero -->&/'
expect_fail "leftover template comment" "template comment left" "$tmp/case/README.md"

mutate x '/<img /d'
expect_fail "no image" "no local image present" "$tmp/case/README.md"

mutate x 's/alt="[^"]*"/alt=""/'
expect_fail "image without alt" "image without alt text" "$tmp/case/README.md"

mutate x 's#\.\./assets/hero\.png#../assets/nope.png#'
expect_fail "image file missing" "image file not found" "$tmp/case/README.md"

mutate x 's#(\.\./assets/hero\.png)#(./gone.md)#'
expect_fail "broken local link" "broken local link" "$tmp/case/README.md"

mutate x 's/^Expected: a single integer\./ghp_abcdefghijklmnopqrstuvwxyz0123456789/'
expect_fail "secret-looking token" "possible secret" "$tmp/case/README.md"

mutate x '/^```sh$/,/^```$/d'
expect_fail "Quickstart without code block" "Quickstart has no code block" "$tmp/case/README.md"

expect_fail "static bad fixture reports several problems" "missing section: What it is not" "$fx/bad/README.md"
expect_fail "static bad fixture: placeholder" "template placeholder" "$fx/bad/README.md"
expect_fail "static bad fixture: broken image" "image file not found" "$fx/bad/README.md"

expect_fail "the shipped template is not a finished README" "template placeholder" "$here/../README.template.md"

out=$(sh "$check" "$tmp/nope.md" 2>&1); rc=$?
if [ "$rc" -eq 1 ] && printf '%s' "$out" | grep -Fq "file not found"; then ok "missing file"; else bad "missing file: $out"; fi

echo "$pass passed, $failed failed"
[ "$failed" -eq 0 ]
