#!/usr/bin/env bash
# Downloads the Path of Building PoE2 data the build needs into data/.
# Usage: scripts/fetch-data.sh [git ref]   (default: the commit this site was built from)
set -euo pipefail
cd "$(dirname "$0")/.."
REF="${1:-4ca8cb203a5220c38c9be970bf7124c62391b790}"
BASE="https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/$REF/src"
mkdir -p data/dds
get() { echo "  $1"; curl -sfL --retry 3 -o "data/$(basename "$1")" "$BASE/$1"; }
get TreeData/1_0/tree.json
get Data/Gems.lua
get Data/Skills/SkillAssets.lua
for f in act_str act_dex act_int sup_str sup_dex sup_int other; do get "Data/Skills/$f.lua"; done
for f in 64_64 128_128 172_172 176_176; do get "TreeData/1_0/skills_${f}_BC1.dds.zst"; done
get Data/Skills/gem-icons_64_64_BC1.dds.zst
get Data/Skills/gem-icons_108_108_RGBA.dds.zst
mkdir -p data/items/bases data/items/uniques
item() { echo "  $1"; curl -sfL --retry 3 -o "data/items/$2" "$BASE/$1"; }
for f in amulet belt body boots bow crossbow dagger flask focus gloves helmet mace quiver ring sceptre shield spear staff sword talisman traptool wand; do
  item "Data/Bases/$f.lua" "bases/$f.lua"
  case $f in traptool) ;; *) item "Data/Uniques/$f.lua" "uniques/$f.lua" ;; esac
done
item Data/ModItem.lua ModItem.lua
item Data/ModRunes.lua ModRunes.lua
node scripts/unpack-dds.mjs data/dds data/*.dds.zst
