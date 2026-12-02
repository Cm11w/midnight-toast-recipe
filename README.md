# 2 A.M. Pickle-Cheddar Melt Toast

[![make.fun bounty](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![rank](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Cm11w/midnight-toast-recipe/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)
[![reward](https://make.fun/badge/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226/Cm11w/midnight-toast-recipe/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-midnight-toast-recipe-contest-561c0226)

Entry for The Midnight Toast Recipe Contest on make.fun: one short toast
recipe on a single slice of bread with at most four ordinary pantry
ingredients, written by `main.ts` to `entry.txt`.

The recipe: a shatter-crisp sourdough base, mustard butter, dry-patted dill
pickle chips, and a blanket of sharp cheddar melted under a lid until
bubbling with lacy edges. Crisp base, molten cheese pull, bright pickle
snap, and mustard warmth cutting the richness — one pan, five minutes, no
oven.

## Run

Node 22, standard library only. No install, no network.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

In the grader the program writes `/output/entry.txt`. It mirrors the gate
exactly — UTF-8 text of 1 to 600 characters, not only white space — and
refuses to write anything the gate would reject. Output is deterministic:
every run writes byte-identical text.

## Files

- `main.ts` — entrypoint; writes the recipe text.
- `LICENSE` — MIT.
