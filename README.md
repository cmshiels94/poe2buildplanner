# Flame Titan build planner

A Path of Exile 2 build site for patch 1.0: a fire Titan (Warrior) plan from level 1 to endgame, and a clickable planner on the full passive tree for every class.

- **Builds:** three versions of the Flame Titan, saved builds, and a blank tree for any class.
- **Act by act:** gems, boss rotation, gear, quest checklist and 123 numbered passive points.
- **Planner:** shortest-path node picking, search, undo, stat totals, and build codes to copy and load.

## Run it

The site is plain files, but it has to be served, because it loads `tree.json`:

```
cd site
python -m http.server 8000
```

Then open http://localhost:8000. Saved builds stay in that browser. Use **Copy code** to move one.

## Password

The page asks for a password on the first visit and remembers it in that browser. Capitals don't matter. It keeps casual visitors out, but it is not real security: anyone who can read these files can get around it.

To change it, replace the `GATE` value in `src/page.html` with the output of this (type the new password in capitals), then rebuild:

```
python -c "import hashlib;print(hashlib.pbkdf2_hmac('sha256',input('Password: ').encode(),b'poe2buildplanner',200000).hex())"
```

## What's here

| Path | What it is |
|---|---|
| `site/` | The finished site, ready to host |
| `src/page.html` | The page: layout, styles, stage text and planner code. Edit this, not `site/index.html` |
| `scripts/route.py` | The order the plan takes its notables, and the pathfinder |
| `scripts/build.py` | Builds `site/` from the game data and `src/page.html` |
| `scripts/fetch-data.sh` | Downloads the game data into `data/` (not committed) |
| `filter/Flame Titan.filter` | The matching in-game loot filter |

## Rebuild it

Needs Bash (Git Bash on Windows), curl, Python 3 with Pillow, and Node 22.15 or newer.

```
pip install pillow
scripts/fetch-data.sh
python scripts/build.py
```

By default the data comes from the exact Path of Building commit this was built from. After a patch, pass a newer one, such as `scripts/fetch-data.sh dev`. A new tree version also needs `1_0` changed in that script.

## Accuracy

Tree positions, node stats and gem text come from the game data. Gems, gear and most notables follow current 1.0 guides, which are linked at the foot of the page. The node order and the extra fire and stun notables are this project's own and have not been damage-tested in game.

## Credits

Data from [Path of Building Community](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) (MIT, see `THIRD_PARTY.md`). The loot filter is [NeverSink's filter](https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2), exported from [FilterBlade](https://www.filterblade.xyz/), with 20 Flame Titan rules added at the top. Game data, passive icons and gem icons belong to Grinding Gear Games. This is an unofficial fan project, not affiliated with or endorsed by them.
