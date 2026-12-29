#!/bin/bash
# The big test in pieces: every test of `full` at its heights, three side by side; it can stop at any moment and goes on where it was.
#   bash tools/tests/big.sh          (run it in the background; again after a stop)
# big_done.txt = "test height" that passed (kept in git), shots/big_log.txt = the lines with the failures.
# A new version of the game: empty big_done.txt first. Do not edit the game file while it runs.
cd "$(dirname "$0")" || exit 1; mkdir -p shots; touch big_done.txt
LIST=1 BOTH=1 node run.js full | grep '^@' | sed 's/^@\([0-9]*\) ([0-9]*): /\1 /' | awk '{for(i=2;i<=NF;i++)print $i, $1}' > shots/big_plan.txt
grep -vxFf big_done.txt shots/big_plan.txt | xargs -r -P 3 -L 1 sh -c 'R=$(H=$1 ALLH=1 node run.js $0 2>&1 | grep -a "^[✔✘]\|^    " | head -12); echo "$R" >> shots/big_log.txt; case "$R" in "✔"*) echo "$0 $1" >> big_done.txt;; esac'
echo "$(wc -l < big_done.txt) of $(wc -l < shots/big_plan.txt) passed"; grep -a '^✘' shots/big_log.txt
