# Owner controls

Cloudflare > Workers & Pages > shubham-diwakar-website > Settings > Variables and Secrets.
Add an encrypted runtime Secret named BREAK_ROOM_MOD_KEY with a long, unique value, then Save and Deploy. Do not put it in GitHub, front-end code, chat messages or build variables.

On the website, double-click the trademark symbol next to the navbar logo (double-tap on touch), or visit /owner.html, enter that key and unlock. The homepage has no footer moderation panel. Choose Chat messages, Confessions or a game's Leaderboard. Refresh before removing a row or clearing the selected data. Every action asks for confirmation. New messages arriving during review cause a conflict; refresh to review them before trying again. Lock controls when finished. The key is held only for this page session.

Before each removal, a recovery snapshot is saved in D1 app_store in the same namespace, under admin-backup-<UUID>. Its JSON contains at, key and the complete previous data. An owner can recover a snapshot using the Cloudflare D1 console; review current data before restoring so newer messages/scores are not overwritten. These are private database backups, not publicly readable API endpoints. Backups persist until the owner removes them separately.

A leaderboard shows each player's personal best and ranks the top 10; it is not a log of every run. Clearing public scores does not clear visitor-local badges or statistics.

# Radio club

The playlist deck contains a CSS radio receiver with decorative playback meters and an ON AIR indicator. Local audio and YouTube playback state control the animation; reduced-motion preferences remain supported. Radio Paradise Main, Mellow and Rock HTTPS streams play directly through the existing audio player. Previous/Next switches stations in live mode. Station names are shown, not song metadata. Streams can be unavailable or region/network restricted; errors allow retry or station selection. Official stream information: https://radioparadise.com/listen/stream-links

# Checks

`node tests/arcade-owner.mjs`
`node scripts/build-cloudflare.mjs`

## Hindi radio sources
Mirchi Hindi: Radio Browser directory listing https://72fm.com/station/cdd3b5a0-47f6-46d5-8209-b78e8b10ff6e . BIG FM: https://tingfm.com/radio/25886 . These are directory-listed feeds, not authenticated city FM feeds from the broadcaster; UI discloses this. Bollywood Classics uses Radio Retro Bollywood, listed at https://www.liveradio.ie/stations/radio-retro-bollywood . Verified HTTPS responses, audio Content-Type and non-empty audio chunks on 13 December 2026. Availability/content can change; no proxy or rebroadcast server is used.

## Hindi-first station groups
MixiFy Hindi Hits, 90s Hits and Evergreen use broadcaster-published URLs from https://server.mixify.in/api/nowplaying and https://mixify.in/ (checked 14 December 2026). Hindi selections cycle only within the Hindi & Bollywood group. Mirchi/BIG FM remain available under Other FM feeds because directory identity does not establish a Hindi-only schedule. International streams remain separate.
