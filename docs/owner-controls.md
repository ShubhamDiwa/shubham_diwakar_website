# Owner controls

Cloudflare > Workers & Pages > shubham-diwakar-website > Settings > Variables and Secrets.
Add an encrypted runtime Secret named BREAK_ROOM_MOD_KEY with a long, unique value, then Save and Deploy. Do not put it in GitHub, front-end code, chat messages or build variables.

On the website, open Developer controls in the footer, enter that key and unlock. Choose Chat messages, Confessions or a game's Leaderboard. Refresh before removing a row or clearing the selected data. Every action asks for confirmation. New messages arriving during review cause a conflict; refresh to review them before trying again. Lock controls when finished. The key is held only for this page session.

Before each removal, a recovery snapshot is saved in D1 app_store in the same namespace, under admin-backup-<UUID>. Its JSON contains at, key and the complete previous data. An owner can recover a snapshot using the Cloudflare D1 console; review current data before restoring so newer messages/scores are not overwritten. These are private database backups, not publicly readable API endpoints. Backups persist until the owner removes them separately.

A leaderboard shows each player's personal best and ranks the top 10; it is not a log of every run. Clearing public scores does not clear visitor-local badges or statistics.

# Radio club

The dancefloor is an animated local scene, not multiplayer presence. It loads on demand and supports pause and reduced motion. Existing YouTube/local playback stays in the radio player. Live station cards open official external players and pause on-site audio. They do not rebroadcast a station into a shared room.

Rebuild the committed club bundle after edits:
`npx --offline -y esbuild assets/radio-club-source.js --bundle --format=esm --minify --outfile=assets/radio-club.js`

# Checks

`node tests/arcade-owner.mjs`
`node scripts/build-cloudflare.mjs`
