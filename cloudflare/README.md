# Cloudflare deployment

This project uses Workers Static Assets and D1. Existing Netlify URLs for API requests are preserved by the Worker router.

1. Create D1 database `corporatemazdoor` and replace the placeholder database_id in wrangler.jsonc.
2. Apply cloudflare/schema.sql using `npx wrangler d1 execute corporatemazdoor --remote --file=cloudflare/schema.sql`.
3. Add Worker secrets YOUTUBE_API_KEY and BREAK_ROOM_MOD_KEY. Never commit secret values.
4. Connect GitHub repository ShubhamDiwa/shubham_diwakar_website, branch main, to a Worker named corporatemazdoor. Deploy command `npx wrangler deploy`. The configured build prepares static assets and adapted handlers automatically.
5. Test the workers.dev preview including chat, playlists, leaderboard and multiplayer before switching the domain.
6. Add corporatemazdoor.online as a Worker custom domain after its DNS zone is active in Cloudflare. Preserve email DNS records during nameserver changes.

D1 starts empty. Historical Netlify Blobs data is not imported automatically. Browser-local tasks stay associated with the same production domain. Keep Netlify available until migration verification completes.
