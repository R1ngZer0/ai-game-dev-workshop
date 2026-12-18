#!/bin/bash
# Excerpt from CinderDelve's repository, shared with permission; lightly edited to remove
# internal names. The full script plants hundreds of bugs, each in its own case; this is the
# harness, the first seven cases, and the ending.
#
# Breaks each browser test and the bundle check on purpose. Every case
# must fail with the message of the guard it targets; the script exits 1 if a
# break survives or fails for some other reason.
# Commit first: each case restores its file with git checkout.
cd "$(dirname "$0")/../.."
if ! git diff --quiet; then echo 'commit or stash first: each case restores files with git checkout'; exit 2; fi
bad=0
rebuild() { node tools/build.mjs >/dev/null 2>&1 && node tools/build.mjs --test >/dev/null 2>&1 && node tools/build.mjs --portal >/dev/null 2>&1; }
verdict() { # name expected-substring output
  echo "== $1"; echo "$3" | grep -v "^all passed\|^ok "
  grep -qF -- "$2" <<<"$3" || { echo "!! $1: expected a failure containing \"$2\""; bad=$((bad+1)); }
}
run() { # name file perl-expr expected tests...
  local name=$1 file=$2 expr=$3 want=$4; shift 4
  perl -0pi -e "$expr" "$file"
  if git diff --quiet -- "$file"; then echo "!! $name: mutation did not apply"; bad=$((bad+1)); return; fi
  # A build that refuses the break is itself the guard; never test stale builds.
  local built; if built=$( { node tools/build.mjs && node tools/build.mjs --test && node tools/build.mjs --portal; } 2>&1 ); then
    verdict "$name" "$want" "$(node tests/e2e/run.mjs "$@" 2>&1)"
  else verdict "$name" "$want" "$built"; fi
  git checkout -q -- "$file"
}
# The unbroken build must pass first, or every verdict below is about the
# wrong failure.
rebuild
base=$(node tests/e2e/run.mjs 2>&1); if ! grep -q "^all passed" <<<"$base"; then echo "baseline fails, fix it first:"; echo "$base" | grep FAIL; exit 2; fi
H=src/test/90-test-hook.js
C=src/style.css
run M1-ignore-seed $H 's/pendingSeed=textToSeed\(q\);/;/' 'wanted CINDER from ?seed' readout
run M1b-ignore-seed $H 's/pendingSeed=textToSeed\(q\);/;/' 'seeds ' seed-from-url
run M2-writable-global $H 's/Object.defineProperty\(window,.__cinderdelve.,\{value:Object.freeze\(\{read:read\}\),writable:false,configurable:false\}\);/window.__cinderdelve={read:read};/' 'the readout could be replaced' readout
run M3-const-hash $H 's/return \(h>>>0\).toString\(16\);/return "abc";/' 'a different seed gave the same floor' seed-from-url
run M4-no-input src/js/80-enemies-input.js 's/if\(dx\|\|dy\)\{tryMove\(dx,dy\);moveCD=110\}/if(0){}/' 'no arrow key moved the hero' input
run M4b-no-input src/js/80-enemies-input.js 's/if\(dx\|\|dy\)\{tryMove\(dx,dy\);moveCD=110\}/if(0){}/' 'touching the d-pad did not move the hero' phone-layout
run M5-wide-controls $C 's/\z/\n#controls{width:130vw}\n/' 'px wide in a 390px screen' phone-layout
# ... (the remaining cases omitted)
rebuild
echo; git status --short
if [ "$bad" -gt 0 ]; then echo "$bad case(s) did not fail as expected"; exit 1; fi
echo "every break failed on its own guard"
