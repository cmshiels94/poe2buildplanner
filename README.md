# Path of Exile 2 Build Planner

A Path of Exile 2 build site for patch 1.0: a clickable planner on the full passive tree for every class, gear for every act by type of build, and a full fire Titan (Warrior) plan from level 1 to endgame.

- **Builds:** the Flame Titan, the COD build (a level 61 crossbow Tactician, in `src/cod-build.json`), your saved builds, and a blank tree for any class.
- **Gear:** 19 types of build, 6 kinds of defence and 9 stages from Act 1 to level 100. Each slot gets a best, good and stopgap item, plus uniques worth wearing.
- **Act by act:** gems, boss rotation, gear, quest checklist and 123 numbered passive points.
- **Planner:** shortest-path node picking, search, undo, stat totals, and build codes to copy and load.

## Run it

The site is plain files, but it has to be served, because it loads `tree.json`:

```
cd site
python -m http.server 8000
```

Then open http://localhost:8000. Saved builds stay in that browser. To share one, press **Copy code** in the planner and send it. Your friend pastes it under **Load code** and presses **Save**. A text file with a build code in it works too: drop it anywhere on the page.

## Host it

Every push to `main` publishes `site/` to https://cmshiels94.github.io/poe2buildplanner/. This needs **Settings > Pages > Source** set to **GitHub Actions** once.

## Password

The page asks for a password on the first visit and remembers it in that browser. Capitals don't matter. It keeps casual visitors out, but it is not real security: anyone who can read these files can get around it.

To change it, replace the `GATE` value in `src/page.html` with the output of this (type the new password in capitals), then rebuild:

```
python -c "import hashlib;print(hashlib.pbkdf2_hmac('sha256',input('Password: ').encode(),b'poe2buildplanner',200000).hex())"
```

If shared builds are set up, change the password there too. In the Supabase SQL editor, with the new password in capitals:

```
update planner.settings set password_hash = extensions.crypt('NEW-PASSWORD', extensions.gen_salt('bf', 8));
```

## Shared builds (optional, not in use)

Builds are shared by code for now. To keep them on the site for everyone instead, give it a free [Supabase](https://supabase.com/) database:

1. Create a Supabase project.
2. Open its SQL editor and paste in `supabase/setup.sql`. Change `CHANGE-ME` to the site password in capitals, then run it. Don't commit the password.
3. Press **Connect** and copy the project URL and the publishable key into `site/config.js`. Never use the secret key.

Anyone with the password can see and add builds. Only the browser that saved a build can change or delete it. Free projects pause after about a week without much use, and you can restart them from the Supabase dashboard.

## What's here

| Path | What it is |
|---|---|
| `site/` | The finished site, ready to host |
| `src/page.html` | The page: layout, styles, stage text and planner code. Edit this, not `site/index.html` |
| `src/gear.js` | The gear rules: which bases and stats suit each type of build |
| `src/gear-uniques.json` | Which uniques suit which builds, and until what level |
| `site/config.js` | Where shared builds would be kept. Blank means each visitor's own browser |
| `supabase/setup.sql` | Sets up the shared builds database |
| `scripts/gear.py` | Builds `site/gear.json` from the item data |
| `tests/gear.test.cjs` | Checks every gear pick against the item data. Run `node tests/gear.test.cjs` |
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

Gear bases, level requirements and stat ranges come from the item data too. Best, good and stopgap are ranked by rules in `src/gear.js`, and the choice of uniques is this project's own. Neither has been damage-tested in game. The resistance penalty for each act comes from one guide site.

## Credits

Data from [Path of Building Community](https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2) (MIT, see `THIRD_PARTY.md`). The loot filter is [NeverSink's filter](https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2), exported from [FilterBlade](https://www.filterblade.xyz/), with 20 Flame Titan rules added at the top. Game data, passive icons and gem icons belong to Grinding Gear Games. This is an unofficial fan project, not affiliated with or endorsed by them.
