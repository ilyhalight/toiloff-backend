# 1.0.19

- Added rename deepseek `1214` and `0910` to DeepSeek v4.1 Flash
- Added rename GLM 5.3 (+ flash) models
- Removed `vibe/` prefix in models from `opencode-with-vibe` plugin

# 1.0.18

- Added `neosmith.intelligent-pro` to `REWRITTEN_MODELS` list (ex `STEALTH_MODELS`)

# 1.0.17

- Added BFF (backend for frontend) endpoints
  - `/` for main page
  - `/models` for models page
- Added endpoint `/stats/models` to see my usage of LLM models
- Bump depends

# 1.0.16

- [!] Migrated config to [microconf](https://github.com/nirelc/microconf) lib
- Replaced floats to integers in some config schemas (`port`, `maxAge`, `ttl`, `expiresAt`, `lifetime`)
- Removed set `true` to config field `webring.enabled` if env variable `WEBRING_ENABLED` unset

# 1.0.15

- Fixed clearing `ё` and `й` in `clearText` function (and also other languages letters with diacritics)

# 1.0.14

- Sort images by name in descending order
- Bump depends

# 1.0.13

- Added endpoint to force delete guestbook message

# 1.0.12

- Added `avgReviewTime` field to guestbook data
- Added `reviewedAt` field to guestbook messages

# 1.0.11

- Added `graceCache` implementation for webring data caching

# 1.0.10

- Added cache webring down response for 5 minutes

# 1.0.9

- Added `/health` endpoint

# 1.0.8

- Field `hrefText` in guestbook message replaced with `subText`
- Added clearing bad unicode symbols in `clearText` func
- Added log errors

# 1.0.7

- Added support change project position by after + before ids
- Fixed webring empty favicon type
- Bump depends

# 1.0.6

- Added webring module

# 1.0.5

- Added notify module with telegram bot support

To enable it, you need:

1. create a bot via [@BotFather](https://t.me/BotFather)
2. get `API_ID` and `API_HASH` at [telegram apps](https://my.telegram.org/apps)
3. set the following env variables:

```bash
TELEGRAM_API_ID=<api_id>
TELEGRAM_API_HASH=<api_hash>
TELEGRAM_BOT_TOKEN=<bot_token>
TELEGRAM_OWNER_ID=<your_telegram_id>
```

4. run `bun worker:notify` to start the notify worker

P.S.: server can skip sending notifications to workers (pub/sub) by setting `NOTIFY_ENABLED=false` env variable. **Enabled by default**

- Migrated `pg` -> `kysely-postgres-js` (bun sql bindings) kysely dialect

# 1.0.4

- Fixed set `imageUrl` as `imageAlt` in `validateProject` validator (on create/update project)

# 1.0.3

- Added images admin module based on fs (upload / delete / list)
- Guestbook upload avatar logic moved to ImagesService
- Added auto create public folders
- Removed `alwaysStatic` for production

# 1.0.2

- Added support of `AUTH_COOKIE_DOMAIN` env field

# 1.0.1

- Fix inconsistence redis client usage
- Added simple error handler for invalid id format in `projects/:projectId`
- Added 404 status code for PROJECT_NOT_FOUND

# 1.0.0

First release of backend for my website. Trying to use modules architect, idk
