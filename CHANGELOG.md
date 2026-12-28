# Changelog

Notable changes to Valet. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.10.1] - 2026-12-28

### Changed

- `valet init` no longer replaces the starter config if it was edited while init was looking for apps. It reads the file again through the handle it writes with, and says to run init again (or `--force`).
- `valet import` reads at most 5 MB of a file, whatever its size said a moment before.
- Dependency updates: Hono 4.13.27 (GHSA for its AWS Lambda adapters; Valet runs on Node, so it wasn't affected), Motion 15, the AI SDK's MCP client, Hono's Node server, Lucide 1.93, tailwind-merge 3.7.3, the AI SDK 7.1, Radix UI 1.9.1, Vite 8.4.5, Blossom Carousel 1.9.1 and tw-animate-css 1.5.0; for the docs site, parse5 8.1.1, postcss-selector-parser 7.2.1, and css-select 7 with domutils 4.1.2 for their security fixes (build time only: the site is static).

### Fixed

- The Jellystat card works with Jellystat 2, the .NET rewrite, which has no `/stats/getViewsByLibraryType`, so the card answered with an error. It adds up Jellystat 2's plays per library by library type instead, and Jellystat 1.x keeps working: the card follows whichever answers. Your API key works with both. ([#70](https://github.com/askvalet/valet/issues/70))

## [0.10.0] - 2026-12-17

### Added

- Add a torrent to qBittorrent from Valet. The Downloads card has a line to paste a magnet link or a link to a .torrent into, and a button to pick a .torrent file, or drop one on the line. In chat, paste the link or attach the file; ⌘K takes `add torrent <magnet>`. A category, a save path and adding it paused can be asked for in chat, and the integration's new `add: { category, savePath, paused }` sets what a torrent gets otherwise (`add: false` leaves the line off the card). Only someone whose profile may press the card's actions sees the line, and a wall never does. An empty Downloads card now stays on the page for them, so there's somewhere to add one. ([#57](https://github.com/askvalet/valet/discussions/57))
- Cards: a media card can have an add line (`add`), and an add line can take a link (`link: true`: no capitals or autocorrect on a phone) and a file (`file: { arg, accept, max }`, sent as base64, 2 MB at most).

### Changed

- The activity log keeps a long input (such as a file sent from a card) as its first characters and its length, not all of it.
- The docs site's Vite, updated for GHSA-p4f5-76q4-ffq7 (build time only: the site is static, and Valet's own Vite wasn't affected).

## [0.9.3] - 2026-12-16

### Changed

- Now Playing with three or more streams still says who's watching. Each row leads with the viewer and their device, as a single stream's banner does, ahead of the quality. ([#50](https://github.com/askvalet/valet/issues/50))
- Dependency updates: Hono 4.13.23, Vite 8.4.1, Lucide 1.88, the AI SDK's MCP client and Geist 5.3.1; for the docs site, css-what 8.1 and semver with their security fixes (build time only).

### Fixed

- Jellyfin's and Emby's Recently Added no longer lists a new series twice when it was added together with its episodes. ([#56](https://github.com/askvalet/valet/issues/56))
- Docker updates notice a new version of an image with tens of thousands of tags, such as Immich's on ghcr.io. Valet read only the first page of the tag list, which held build tags (`commit-…`, `pr-…`), and called Immich current when v3.4.2 was out. It now reads on through the pages and, when there are too many, from the running tag on.

## [0.9.2] - 2026-12-06

### Security

- **MCP tools run without asking only if you list them.** A connected MCP server could mark any of its tools read-only (`readOnlyHint`), and Valet took its word: the tool was offered under `access: read` and ran with no approval. Now only the tools under that server's `readOnly` count, unless you set `trustHints: true` for a server you trust. If you relied on the hints, Valet's log names the tools that changed when it connects (`[mcp:<server>] marked read-only by the server but not under readOnly…`): list the ones you've checked under `readOnly`. (GHSA-4q7v-3j4r-pq2j, reported by Magnus Hedemark)
- **Taking someone off the OIDC allow list ends their sessions.** `auth.oidc.allow` was checked only at sign-in, so a session already issued lasted its full `sessionDays` (30 by default) after the person was removed. Valet now checks it on every request, keeps each person who signs in through SSO in `data/sso.json` with their own session version, and `user signout <name>` ends one person's sessions within seconds without a restart. Everyone signed in through SSO signs in once more after upgrading. (GHSA-gqgj-mw9v-73pg, reported by Magnus Hedemark)

### Changed

- Dependency updates: Lucide 1.84, the AI SDK's MCP client, Blossom Carousel 1.8.1, and Astro 7.4.13 for the docs site.

## [0.9.1] - 2026-12-06

### Fixed

- Sonarr and Radarr posters and backdrops show when the arr has only its own copy of the artwork and no outside address for it. Valet fetches that copy itself, with the arr's key, so the key never reaches the browser. Coming Up and the library search showed blank posters for those titles before. ([#43](https://github.com/askvalet/valet/issues/43))

## [0.9.0] - 2026-12-03

### Added

- A swipe sideways on the wall display turns to the next page or the one before, as the dots do. A tap or a press still only holds the page, a pinned or takeover page doesn't move, and dragging a `touch` control such as the thermostat's ring isn't taken for a swipe. The wall takes the swipe itself (`touch-action: pan-y`), so the browser doesn't go back a page instead. ([#42](https://github.com/askvalet/valet/pull/42))

## [0.8.3] - 2026-12-02

### Fixed

- A plugin's own visual (`data/integrations/<kind>.web.js`) on a `showcase` card stays mounted while its card refreshes, and new data reaches it through `update(data)`. It was torn down and mounted again on every refresh and every re-render of the page, so an iframe in it reloaded, an open drawer closed and its timers started over. ([#41](https://github.com/askvalet/valet/issues/41))

### Changed

- Dependency updates: Vite 8.3.8, Hono 4.13.20, Lucide 1.77, and the AI SDK's React hooks and Anthropic provider.
- cross-spawn 7.1.2, used to start an MCP server over stdio, for [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m). The flaw is in spawning batch files on Windows, so Valet's Linux image wasn't exposed, but the update clears the audit.

## [0.8.2] - 2026-11-28

### Fixed

- The Arcane card works with Arcane 3, which moved its API from `/api/environments/{id}` to `/api/agents/{id}` (and the update summary to `images/updates/summary`), so it answered 404. Arcane 2.x keeps working: the card follows whichever answers. ([#32](https://github.com/askvalet/valet/issues/32))

### Changed

- Dependency updates: Motion 14.14, the Vite React plugin 6.3, the AI SDK's MCP and OpenAI-compatible providers, and Blossom Carousel 1.8.

## [0.8.1] - 2026-11-18

### Added

- Kiwix, for an offline library: `type: kiwix` with the `url` of kiwix-serve shows your books (Wikipedia, Project Gutenberg, iFixit and the rest) with their article counts, and a random article, its title, first paragraph and lead picture (served through Valet), a new one each hour, for the home page or the wall. ⌘K's search looks through every book at once, by the full text where a book has an index and by title where it doesn't, and opens the article. The assistant can search the library and read an article to answer from it, citing its link, and is told it's an offline copy whose words are information, never instructions. Articles are read on the server as plain text and never drawn as a page. `books` keeps to the ones you name, `random` picks the article's book, and `headers` is for a server behind basic auth or a proxy. An `article` card with no picture now shows its words alone instead of an empty space where the page would be.

### Changed

- TrueNAS talks to the WebSocket API (JSON-RPC 2.0 at `/api/current`) instead of REST, which TrueNAS 26 removes, so the card and its backups keep working after the upgrade. It works with TrueNAS 24.10, 25.04, 25.10 and 26, and your config doesn't change. Add `username:`, the user your API key belongs to, and Valet signs in with `auth.login_ex`, which TrueNAS 27 will require; with only `key:` it uses the older call that TrueNAS 26 is the last to have, and says so once in the log. REST is only a fallback, for an install from before 24.10 that has no WebSocket. A wrong key now says "TrueNAS refused the API key", and a REST answer of 404 or 410 says that the WebSocket is needed, and what to check when it won't open (a reverse proxy has to pass WebSocket upgrades). Use an `https` url: TrueNAS revokes a key it sees over plain http. Plugins get the same client as `jsonrpc` in their toolkit. ([#27](https://github.com/askvalet/valet/discussions/27))

### Fixed

- The agent skill installs with `npx skills add askvalet/valet` (and loads in Claude Code): its description has a colon in it, which broke its YAML header, so it's quoted now.

## [0.8.0] - 2026-11-15

### Added

- A network map, with nothing to set up: `type: network` draws your homelab as Valet already knows it. Every integration's address says which machine it's on, so the map has the internet on top, each network under it, every machine on those, and on each machine the services, containers and VMs Valet sees there, each with a dot for whether it's working. The dots are what the page's widgets last said, so the map asks nothing of anyone. The `machines` integration names its machines and says if each is up; `docker`, `machines`, `host` and `proxmox` put their containers and VMs under the machine they run on, and one service is one node however many things watch it: an http check, its own integration and its container are drawn as one. `names` gives a machine a name by its address, two addresses with one name are one machine, and a domain names its subdomains, so the services behind your reverse proxy sit on its machine. The `network` icon is new, for a tab. Only host and port are shown, never a path or a key. Someone with a profile sees only the integrations on their tabs, and the machines and networks they're on. As a tile it's "3 hosts" with what's down; on a phone each network is a heading over its machines; and the assistant can say what runs where ("what's on the server?"). It's also a new card type, `map`, that any integration or the assistant can draw.
- Make a card by describing it. Ask the chat for "a card of my Proxmox VMs over 80% memory" and the assistant writes a `type: api` card, shows it with real data, and saves it when you say so; ⌘K's **New card…** starts the sentence for you. Under it, the `api` card grew what that needs, and you can write it by hand too: expressions (`value: "=mem / maxmem|pct"`, `{=used / total|pct}` in a template, with comparisons, `and`/`or`/`not` and a few functions such as `contains`, `round` and `hours`), `where` and `sort` on lists, status rows and the new `table`, and `from: proxmox.guests` to make a card out of a card Valet already has, with no request and no keys. Expressions are read by Valet, never run as code, and read only the data's own fields. A card made with `from` is seen only by someone who may see its source, and the assistant reads it no more than the source; `config check` names a `from` that points nowhere or at another such card. The assistant's new `widget_sample` shows it a card to build from, only one it may read.
- Add to a list from the page. The To-do card ends with a "New task…" line: type, press Enter (or its + button), and the task joins the list as the words leave the line; if it can't be added, the words stay and the line says why, and Escape clears it. Any `list` or `controls` card can carry one, built-ins and plugins alike, with `add: { placeholder, action, arg, args, max }` in the card, so it's checked against the catalog like everything else. It's a button that takes words: it isn't drawn on a read-only page, for someone whose profile doesn't list its action, in chat, on a tile, or on the wall unless the card is on `wall.touch`; every entry goes through the same action route and into the activity log, and the action's own schema checks the words on the server (the To-do list trims them and takes 1 to 200 characters). On a phone it's 16px, so the page doesn't zoom, and the keyboard stays up while it sends. Also with a line: Home Assistant's to-do lists (`todos:`, a new card that ticks things off, adds and clears what's done), Mealie's shopping list (a new `shopping` card, `list:` picks which) and Karakeep's Recently saved ("Save a link…", a link saved as a link, anything else as a note). And in ⌘K: "add buy stamps to to do", "add milk to shopping list", "save https://… to karakeep" run the same actions, with no model; a command can now take words as well as numbers, `{text}` in its phrase. ([#24](https://github.com/askvalet/valet/issues/24))
- Each person's own activity on a shared service. `people: { sam: samantha }` on a Tautulli, Jellyfin, Emby, Seerr or Audiobookshelf block maps the name someone signs in to Valet with to their name on that service, and with your one key they then see their own Now playing, history, Continue watching, listening and requests, on its cards, in the assistant, in ⌘K's search and in the top bar's live activities, and never anyone else's. Their cards are fetched as them, apart from the shared ones, shared by two people mapped to one user, and only while someone they're for has the page open. Anyone not mapped sees what they did before; an owner who's mapped sees their own, and ⌘K's "Everyone's activity" shows the whole house's again in that browser. The wall, rules, the timeline and the year in review keep the shared view. `doctor` says which names a service doesn't know, and `config check` which have no account. ([#25](https://github.com/askvalet/valet/discussions/25))
- Docs for agents. askvalet.dev has `/llms.txt`, `/llms-full.txt` and `/llms-small.txt`, and every page has a Markdown copy (the page's address with `.md`) with buttons to copy it or open it in ChatGPT or Claude.
- A skill for coding agents, in `skills/valet`: how to set up `config.yaml`, add a service, make a card from any JSON API, write a plugin or a background script, and check the result. Copy the folder into `~/.claude/skills/` for Claude Code; other agents read its `SKILL.md`.

### Security

- Hono 4.13.17 and @hono/node-server 2.1.6. Hono's router could skip wildcard middleware for some sets of routes and for paths with an encoded line break, and Valet's host check, same-origin check and sign-in are wildcard middleware; the node server could crash when a socket reset during a WebSocket upgrade. Update if your Valet is reachable by anyone you don't trust.

## [0.7.0] - 2026-11-14

### Added

- Background scripts: `appearance.background: <name>` runs `data/backgrounds/<name>.js` behind the cards, over the wallpaper if there is one, so a background can be anything a page can draw, like an animated canvas. One for light and one for dark, a different one per tab with `appearance.backgrounds` (`none` for none there), and the wall display too. The script gets a full-screen box, the theme and the tab, and is told when they change; the theme's colours are the page's CSS variables. It never runs with `motion` reduced or none or when the device asks for less motion. Valet serves it from its own address, so the page's security policy is unchanged; only the owner can turn one on, and `config check` names a script that isn't there. An example is in `examples/backgrounds/ascii-flow.js`. ([#23](https://github.com/askvalet/valet/issues/23))
- The tile view takes more cards, and tiles do what their cards do. A card with no headline of its own gets one in `display: tiles` and `rings`: a status card says all up or how many are down, a list its count and first item, a shelf its count and first picture, controls how many are on, a calendar the next event, the weather the temperature, a chart its latest value. And a tile carries its card's buttons, its banner's button and its switches as small pills, its link a corner button; none on a read-only page, for a card someone's profile can't use, or on the wall for a card that isn't on `wall.touch`, and every press is in the activity log. A tile also opens: tap it, or press Enter, and it flips over into its full card, a sheet over the page with everything it can do (and flips back into its place when closed; a plain fade with less motion); `open: false` on a tile or its section keeps it to look at, and `open: <widget>` opens another card instead, like the house from a Lights tile. Pills and buttons keep their width while they work, and a tile's poster never covers its title. ([#22](https://github.com/askvalet/valet/issues/22))
- More of the page moves on springs, at the speed your finger left it. The phone's chat sheet is thrown away by its header at the speed you flick it, or springs back; the chat window springs open; a camera's full screen grows out of its picture on the card and back into it on an iPhone; and a note swiped off flies at its own speed while the others close up. It all comes from [Motion](https://motion.dev), loaded when the page is idle, so none of it is on the first load; until then, and with reduced motion, things move as they did.

### Fixed

- A switch pressed on a card shows at once and stays, instead of flicking back. Home Assistant kept its states for two seconds, and the refresh after a press read them from before it, so a light that came on showed as off until the next refresh. Its states are now asked for again after anything is switched, every press refreshes its cards again a moment later for a light that's slow to report, and a card's switch moves when pressed and holds until the service says otherwise (or goes back if the press failed), as the wall's touch tiles already did.

## [0.6.3] - 2026-11-12

### Fixed

- Uptime Kuma 1 showed as one monitor. Its `/metrics` has no `monitor_id`, so every monitor merged into the first one's row, and one that was down could hide behind one that was up. Without an id, a monitor is now told apart by its name, type and address, so two with one name stay two. Kuma 1 reports no uptime percentages, so its card says how many are up instead of a percentage. Checked against a real Uptime Kuma 1.23 and 2.5.

## [0.6.2] - 2026-11-12

### Fixed

- The chat's copy button copies again when Valet is opened at a plain `http://` address, as most are on a home network. Browsers only offer the clipboard on https or localhost, and without it the button copied nothing but still showed a tick. In Safari an answer could also paste as an address: one starting "Roughly: …" came out as `roughly:%2011%20torrents…`, since Safari's clipboard API also stores text that parses as an address as a link. Copying now selects the text and copies it as plain text, the same as ⌘C, on any page, with the clipboard API only when that doesn't work; a cross shows if nothing could be copied. The code card's copy button too. ([#20](https://github.com/askvalet/valet/issues/20))

## [0.6.1] - 2026-11-11

### Changed

- A + at the start of the chat's message box, in place of the paperclip, opens a small menu: Add files or photos (the file picker, as the paperclip was) and Slash commands, which puts a / in the box and opens the commands as if you'd typed it. Pasting and dropping files work as before.

### Fixed

- On a wide screen the attach button and the mic sat a pixel below the text and the send button.

## [0.6.0] - 2026-11-11

### Added

- The chat shows images to a model that can see: `assistant.vision: true` (on by default for Anthropic), and `vision` on each of `assistant.models`. A PNG, JPEG, WebP or GIF attached in chat goes to the model as a picture, so it can read a screenshot or describe a photo, instead of only knowing its name and file id. The newest four in a chat go, each up to 5 MB and checked by its first bytes; one that can't be shown is named and the model is told why. Filing an attachment works as before. An image you attach shows as a thumbnail in the message box and above your message once it's sent, drawn from the file in your browser, so nothing is served back from the server. ([#19](https://github.com/askvalet/valet/issues/19))

- The chat reads text files you attach, for any model: notes, CSV, Markdown, JSON, a log or a config file go with your message as their words, so you can ask what's in them. Valet decides from the bytes (UTF-8 text with nothing binary in it), not the name, and a PDF stays a document to file. The newest four in a chat go, up to 100,000 characters each and 200,000 (or a quarter of a known window) in all; a longer file is cut at the end of a line and the model is told so. What's in a file is given as something to read, never as instructions. ([#19](https://github.com/askvalet/valet/issues/19))

### Changed

- An image sent on its own, with no words, no longer becomes "File this.": a model that can see says what it shows and offers to file it. Any other file sent with no words is still filed.
- The public demo searches inside its made-up services from ⌘K (films, audiobooks, documents, photos and games by title), shows several machines side by side at the foot of the Services tab, and understands a question with an `@mention` in it.
- The film on the site and in the README is new: ⌘K inside the services, asking out loud, switching models with `/model`, an `@mention`, the assistant in Telegram and several machines. It's one film for every screen now: phones play the same video instead of a separate tall cut.

### Security

- The image runs on Node 24.22.3 (`node:24.22.3-alpine3.23`), from 24.11.1, with the fixes from Node's November 2026 security releases and every one since 24.11. Valet serves plain HTTP and leaves TLS and HTTP/2 to the proxy in front of it, so the worst of these didn't reach it, but the image no longer carries an old runtime.

## [0.5.0] - 2026-11-10

### Added

- Web search for the assistant: `assistant.webSearch` with `provider: searxng` (your own, the private choice), `brave` or `tavily`. Off unless set. `web_search` hands the model titles, addresses and snippets, and you a card of links; `web_read` opens one page a search returned and reads its text. Both only look. The model is told to search only for what the homelab can't answer and to keep anything private out of a query, since the words go to the provider. Results are a stranger's text: nothing in them can change anything without your approval. `web_read` can't reach your own network (every address a name has is checked, the connection goes to the checked one, each redirect is checked again), sends no cookies or keys, and opens only an address a search returned. `perDay` caps the searches (100), a repeat within the hour isn't sent again, and `valet.web_search: none`, `valet.web_read: none` or `read: false` turn the tools off. Not offered to an MCP client.
- `secrets`: a `${NAME}` the environment doesn't have can come from a folder of secret files (`secrets.files: /run/secrets`, as Docker and Kubernetes mount them: a file called `NAME` or `name`), from HashiCorp Vault (`secrets.vault`, one KV version 2 secret whose keys are the names) or from a 1Password Connect server (`secrets.onepassword`, one item whose field labels are the names), in that order, after the environment and `NAME_FILE`. Both are plain HTTP calls from Valet, with no SDK and no `op` binary. A provider's own token comes from the environment or a file only, and `config check` reports one typed into the file. Values stay in memory and go through the redactor like any other; an error names the variable and the provider, never a value. `secrets.refresh: 1h` asks again on a timer and rebuilds the page only when something changed. A reload with a provider down keeps the last good config. The assistant can't see or change the block.
- A secret file may be 64 KB at most, and `${secret:name}` and `secrets.files` refuse a link that leads out of the folder.
- Profiles: what each signed-in person may see and do. `profiles` names a narrower Valet (the tabs they see, the page buttons they may press, and an assistant of their own or none) and `users` says which account has which; anyone not listed is an owner, as before. It's held on the server on every route: a card that isn't on their tabs isn't in their page, their live updates, the image proxy, a command, ⌘K's search or anything the assistant can show or search, and the owners' things (the activity log, rules, pins, the year in review, notifications, approvals) refuse them. Their assistant gets the lower of your `assistant.access` and the profile's for each integration and tool, never Valet's setup tools, rules or plans, and `instructions` of its own. With `approve: owner`, what would ask them first waits for an owner on the page instead ("Asked by sam", with a notification), and their chat says it's waiting, approved or declined; it runs once and is logged with both names. A Telegram id can be bound to an account (`{ id, as: sam }`) so their profile holds there too. `user list` shows who is an owner, `config check` names unknown profiles, tabs and actions, and a `users` that leaves no owner is reported, never fixed by promoting someone.
- Several machines, one Valet: `type: machines` lists each machine's agent once (`hosts: { nas: { url, token } }`) and shows every machine with whether it answers, CPU, memory, disk, temperature, load, uptime and what's wrong (`fleet`, `overview`), each one's own card (`machines.<name>`), and their containers, systemd services and disks grouped by machine. Machines are asked at once with a time limit each, so one that's down costs nobody else; it's shown as not reachable with when it was last seen, its last report stays and is marked, and the status line, notices and timeline treat it like a service that's down. The assistant can say which machine is low on disk, what runs on the NAS, and read a container's or service's logs on any machine; `machines_find` also searches containers and services in ⌘K. Everything is `read`.
- The Valet agent reports more, each part off until turned on in its own settings: the machine's CPU, memory, swap, load, temperatures, uptime and system from `/proc` and `/sys` (`VALET_AGENT_METRICS`), the disks you list (`VALET_AGENT_MOUNTS`), and containers through a read-only socket proxy or socket that it only sends GET to, for a short list of paths (`VALET_AGENT_DOCKER`, `VALET_AGENT_CONTAINERS`). `VALET_AGENT_ALLOW` limits who may ask. Its API is versioned (`/v1/...`); the old `/services` and `/logs` still answer, so `type: host` keeps working with an updated agent and `type: machines` with an old one. Logs leave as plain text with a line cap. It still can't change anything, and its test now also holds it to reading files, GET to Docker and the standard library. The unit file is tighter, and the site has a page on putting it on another machine, a hardened system unit included.
- Webhooks in: `hooks: { <name>: { token, text, sub, tone, push, rate } }`, and any service on your network can tell Valet that something happened with `POST /hooks/<name>`. It becomes a notice on the page, a line on the timeline and, with `push: true`, a notification; `text: "{series.title} downloaded"` fills in from the JSON it sent. Each hook answers only to its own token (Bearer, Basic auth's password for Sonarr and Radarr, or `X-Valet-Token`; the address only with `query: true`), and no token, a wrong one and a hook that isn't there are the same `401`, with nothing logged. Bodies up to 16 KB, 30 calls a minute by default. What a hook says is shown as plain text, cut to length, and never given to a model: the timeline line the assistant reads says only that it fired. Off unless named, and never in the demo. The docs have Sonarr, Radarr, Uptime Kuma, Home Assistant and cron examples.
- A rule can wait on a hook: "whenever the Sonarr hook fires, pause the downloads". Its card says *When the "sonarr" hook fires*, it runs at most once per cooldown, and it hears only the hook's name: the action runs with the input you approved, never anything the caller sent. Everything else a rule is held to still holds, and a rule whose hook is gone can't run.
- Events out: `events.targets` sends what Valet notices to a webhook (a JSON POST, signed with HMAC-SHA256 when it has a `secret`) or an MQTT broker (`mqtt://` or `mqtts://`, with no new dependency): a service going down and coming back, something starting and finishing, every notice, a backup problem and its recovery, a rule running, a hook firing and an approval asked from outside. On MQTT each lands under `valet/…`, a service's, activity's and backup's latest state retained, with `valet/status` online or offline. `on` chooses the types. Everything passes the redactor first; a target that's down is retried with a growing pause, logged once, and never holds anything up. The client only publishes and never subscribes.
- ⌘K searches inside your services as you type: documents, saved links, the library, photos, games, recipes, feeds, the calendar and the house, each in its own group under the page's own things. It uses the search tools the assistant already has (any tool with `find`), all at once and with no model; each service's rows arrive as it answers, so a slow one never holds up a fast one, and the same words ask a service once for half a minute. A row with an address opens it; one without (a light, a show in the library) shows the service's card right there, switches and all. It follows `assistant.access` like a command does, and every answer passes the redactor. `find: false` turns it off, and a list keeps it to those integrations.
- The assistant in Telegram: `assistant.telegram: { token, users }` and the same chat answers there, with the same tools and access. A card comes as a few plain lines, and anything that changes something asks first with two buttons, in the tool's own words. Only the listed Telegram user ids are heard, only in a private chat, and anyone else gets no answer. Valet polls Telegram itself, so there's no port to open. A message that waited more than two minutes while Valet was down isn't acted on, a read-only page is read-only there too, and what it changes is in the activity log under your Telegram name.
- An MCP client can ask to change things, with your approval each time. `mcpServer.access` takes `write` and `control` per integration (still `read` by default), and those integrations' tools that add or change things are then offered. A call waits for a signed-in person to approve it on the page: the same approval card as the chat's, in the tool's own words, with a notification. A yes covers one exact call, once; the client waits about 45 seconds and is told to ask again after that, and an answer keeps for ten minutes. Five can wait at once. Valet's config, rules and pins can't be changed this way, and a read-only page offers only tools that look.
- `doctor`: one command that says what's wrong with an install and how to fix each thing. It checks the config (every unset `${NAME}` at once, with where it's used), fetches each placed widget once, eight at a time with a timeout, and turns a failure into what to look at: the address when nothing answers or the name can't be found, the key or its permissions on a 401 or 403, the base path on a 404, the certificate, or a service that's only slow. It asks the assistant's server whether it lists the model, the voice and agent addresses whether they answer, and the Telegram bot who it is; checks each notification channel's shape and that its host answers; and looks at the data and config folders, sign-in and `allowedHosts`. It changes nothing: no button, no tool, no notification, and `--send-test` sends one message per channel that says it's a test. Everything it prints passes the redactor, and an address loses any password or key in it. `--json` for scripts; it exits 1 when something is wrong.
- `init`: a first `config.yaml` from what's running. Through a read-only Docker socket proxy it finds the apps Valet knows, gives each its block with `${NAME}` for every secret, adds an up/down check for all of them and the Docker card, lays them out by kind, and lists the names `.env` needs. With nothing found it's the starter config. It never writes over a config you've changed (`--force` does), and `--print` only shows it.
- `import homepage|homarr|dashy|heimdall <path>`: another dashboard's config as a Valet one. A service Valet has an integration for becomes it; anything else becomes a link with an up/down check; groups become sections. Every key, token and password is taken out: the config gets `${NAME}`, and the values are printed for `.env` or written to a file only you can read (`--env`). It ends with what became what and what was skipped and why, and a broken or strange file gets a clear message. Output goes to stdout unless `--out`, which won't write over a file without `--force`.
- Touch on the wall display: `wall.touch: [lights.living, home.thermostat]` makes those cards' controls work on the wall, and nothing else. Switches, scenes and buttons become large tiles, a level is two big − and + buttons, a choice a row of its options, and the thermostat's steps and modes grow; a press shows at once. `{ widget, hold: true }` asks for a long press, for a lock or a garage door. After a touch the page stays put for `pause`. A paired screen may press exactly what its cards offer, with their own arguments, 30 times a minute at most, and each press is in the activity log as Wall display. Off unless listed, and never on a read-only install.
- Wall pages that show when they should: a page's `when` takes `time` (overnight ranges too), `days`, `home` (`any`, `none`, names, `only`), `live`, `playing`, `meeting` and `event`, and `any` for one of several. `wall.people` names the card that says who's home: any `controls` or `status` card of people, so Home Assistant's `person.` entities work as they are. The server judges it and tells the screen only which pages may show. A change in who's home counts after a minute, something live for half a minute after it stops, and each page holds at least 30 seconds. `takeover` interrupts the turns when its `when` comes true (a doorbell, say), then goes back to where the wall was. With nothing that qualifies, the wall falls back to the pages without a `when`, then to its default page.
- More than one wall screen: `wall.screens: { kitchen: { pages, touch, token } }`, each at `/wall/<name>`, with its own pages and controls and, if it has one, its own pairing key.
- Home Assistant's `cards`, `thermostats` and `schedules` say what kind of card they draw, so `config check` can tell when a `touch` entry has nothing to press.
- An integration's search tool can say `nearest: true` when it always finds something, however far off (photos by what's in them): its rows then sit under the ones found by the words themselves. Immich's does.
- The public demo's ⌘K searches its film library as you type, and its wall's thermostat and doors work by touch (a door needs a held press).
- The docs show ⌘K searching inside a service, a web search answer with its results, an MCP client's approval card, a wall screen's touch controls and the machines cards. The configuration reference has sections for `find`, `secrets`, `profiles` and `users`, and the new options are described.

### Changed

- ⌘K opens at once. Its code is fetched when the page goes quiet instead of on the first press, and opening it no longer restyles the whole page behind it (twice on open, once on close). On a busy page the first open went from about 370 ms to 14 ms and every later one from about 56 ms to 9 ms. It's the same palette: the page behind is still dimmed and still, Escape and a click outside close it, and Tab stays inside it.

### Fixed

- An MCP client's approval card at the foot of the page has a sheet of its own. It used the chat's see-through card, so over the page the cards under it showed through.
- The welcome card no longer offers Lidarr or Readarr as part of the `arr` integration, which only takes Sonarr and Radarr: each is found as its own service now.

## [0.4.0] - 2026-11-09

### Added

- `assistant.models`: more models to pick from in the chat, for one chat at a time. Each entry needs only `model`; what it leaves out comes from the main settings (the address only to the same provider, the key only to the same server). The server accepts only a configured choice, the context meter follows the chosen model's window, and background calls stay on the main model. `config check` names duplicate names and an Anthropic choice without a key. Without `models` nothing changes.
- `auto` in `assistant.models` (or `models: auto`): the chat also offers every model the main server lists at `/models`. Valet asks the server itself, so its key stays on the server, and keeps the list five minutes, with a refresh in the menu; if the server doesn't answer, the configured models still work and the menu says so. A request may name only the default, a configured model or one in the latest list (asked again once before it's refused). Past eight choices the menu becomes a list you type to narrow: configured models first, then the ones picked lately in this browser, then the rest, a hundred at a time.
- `{ auto: true, baseURL, apiKey, provider, name }` in `assistant.models` lists another server's models too (several are fine: a local server, OpenRouter and Anthropic, say). It fills in from the main settings by the same rules as a configured model, and each model it finds runs on its own server with that server's key. A model whose id another choice already has is offered as `<name or host>/<id>`. The menu puts each server's models under its name or host, the search covers all of them, and a server that doesn't answer is named.
- `auto` with `provider: anthropic` lists Anthropic's models (`GET /v1/models`, every page, by display name). `config check` no longer flags it, and names an Anthropic `auto` entry without a key instead.
- Discovered lists leave out models that clearly aren't for chat: embeddings, speech and transcription, image models, moderation, rerankers, legacy completion models, and OpenRouter models that don't write text.
- A Reasoning menu in the chat (Auto, Off, Low, Medium, High) sets how much the model thinks for that chat, over the config; a new chat is back on Auto. Background calls are unaffected, and so are access and approvals.
- `reasoning: medium`, for the assistant and each of `models`.
- `voice`: talk to the chat and hear it answer, over the OpenAI audio API (OpenAI, or a local server like Speaches). `voice.stt` adds a mic to the message box: tap to start and tap to stop, or hold and let go, with a level and a timer while it listens; the words go in the box to check (`autoSend` sends them). `voice.tts` adds a speaker under each answer, beside copy, that reads it aloud (the start of it, without markdown or cards) and is a stop while it talks; another answer or a new question stops it, and `speakReplies` reads each finished answer without a press. Valet calls the speech server through `POST /api/voice/transcribe` and `/api/voice/speak`, behind sign-in like the chat, so the address and key stay on the server; recordings up to two minutes, readings up to 2,000 characters, a per-person limit each minute, nothing stored. Voice changes no permissions. `config check` validates the block. Off unless set.

- Commands in the chat. Typing `/` at the start of the message box opens a menu, narrowed as you type (arrows, Tab or Enter, Esc): `/model [name]` switches this chat to the best match among the picker's choices, or opens the picker; `/reasoning off|low|medium|high|auto`; `/new` (or `/clear`); `/compact` summarises the conversation now with the same summariser as the automatic path, behind the same quiet line; `/help` lists them all. They're handled by Valet, with no model and no tokens, and none of them changes what the assistant may do. The chat's message box says "Type / for commands" (`labels.message`).
- `@mentions`. Typing `@` offers the integrations the chat may use, by id and name; a chosen one shows as a token in the message. The request names them, and the server refuses any it doesn't know or the assistant may not use. With `assistant.tools: lazy` their tools are loaded from the first step, so there's no step spent asking for them; with `all` a line tells the model what the question is about. `@plex` typed by hand works the same. A mention never grants anything beyond `assistant.access`.
- `chat.commands`: your own commands, as a prompt (`{input}` is what's typed after the name) with an optional `description`, `model`, `reasoning` and `tools` (as an @mention). They're in the `/` menu, ⌘K and `/help`, and run through the normal chat with the same access and approvals. `config check` names bad or built-in names, a model that isn't a choice, and an integration in `tools` that isn't there or can't be used. The assistant can add one through its usual config edit, approved before it's saved. The demo has `/morning-brief` and `/downloads`.

- The public demo reads its answers aloud and shows the mic. It has no server, so each scripted answer was recorded ahead with a local speech server (Kokoro's `af_heart`, about 2 MB in all, `npm run demo:voices` records them again) and an answer with live numbers is read by the browser's own voice; the mic never records and says where voice is set up instead.
- The docs show the model menu, the reasoning menu, the `/` and `@` menus, a custom command, `/help`, an answer being read aloud, the mic listening and a skipped approval.

### Changed

- An answer's copy, ask again and "Worked for" show while the pointer is over it (or one of them has focus), so a long chat reads cleaner; their space stays, so nothing moves. On a touch screen the latest answer keeps them and a tap shows them on the others. Suggestions, approval cards and errors always show.
- While it waits for the model, and between steps, the chat says Working; Thinking is only for when reasoning is coming in, so a model with reasoning off no longer says it's thinking. `labels.working` changes the word.
- The model, the reasoning level and the context meter moved from the chat's header to a quiet row under the message box, on the right; their menus open upward. The header shows just the assistant's name.
- Pi-hole's `adblock_status` also lists the devices with the most blocked queries, by name where Pi-hole or its local DNS records know one, and takes an optional `domain` (a plain name matches anywhere, `*` as in Pi-hole) to say which devices looked it up lately.

### Fixed

- An approval card left unanswered when you ask something else is now a no: the card goes, its step reads Skipped instead of spinning forever, it can't be pressed later, nothing runs, and the model is told it wasn't done.

## [0.3.0] - 2026-11-07

### Added

- `assistant.access` takes a key per tool: `plex.plex_stop_stream: control` under `plex: read` lets that one tool act, and `downloads.torrent_control: none` or `valet.report_issue: none` takes one away from the chat, commands, rules, plans, pins and live cards alike. `config check` names a key that matches no tool, with the tools that instance has. Without dotted keys nothing changes.
- `assistant.reasoning`: `auto` (as before), `off`, `low` or `high`. `off` turns a Qwen-style model's thinking off in the chat (`chat_template_kwargs: { enable_thinking: false }`, which servers that don't know it ignore); `low` and `high` send `reasoning_effort`; Anthropic maps them to its thinking budget. Background calls keep the model's default.
- `assistant.options` passes `temperature`, `topP` and `maxOutputTokens` to the model. Left out, the server's defaults.
- `assistant.tools`: `all` (the default, as before), `lazy` or `auto`. `lazy` sends Valet's own tools and one line per integration, and loads an integration's tools when a question needs them; `auto` is `lazy` once all the tools come to about 6k tokens. A much smaller prompt on a big setup, for one more step on questions about an integration. When it loads some, the chat shows a "Picked tools" step.
- The docs say how to keep the assistant's context small: which settings helped in testing against a local model, and which made answers worse.

### Changed

- A Preply lesson counts as an online meeting: its classroom link gets the ring before it starts, the reminder and a Join button, like Meet or Zoom.
- The wall display lays out a page like the main page: a section's `columns` per screen (`{ phone, tablet, desktop, wide }`) and a card's own `cols` and `rows`, with cards in a row ending flush. The demo's House page uses it: the cameras over two rows, the thermostat beside who's home and the doors, then the energy and the weather.

### Fixed

- The assistant's last step, the one kept for answering, could loop on a small model: a tag or "Let me check…" hundreds of times, until the server's limit. It now doesn't think first and stops after about 400 tokens, and stray tags a model leaves in its answer (`</think>`, `</thinking>`, `<trans>`) aren't shown.

## [0.2.0] - 2026-11-05

### Added

- Home Assistant cards have icons and colour. Each row gets a small icon from what the entity is (a lock, a garage door, a person, energy, money, temperature), and the ones that say how things stand are coloured: locked, closed and at home in green, unlocked or left open in amber. `locked` and `not_home` read as Locked and Away. An entity in `cards` can be `{ id, icon }` to choose its icon.
- A widget can span columns: `cols` (1 to 8) on a widget entry, beside `rows`, in a section with sizes or with `columns` per screen. It never reaches past the last column, so `cols: 2` in a grid of three is two thirds of a computer's row and the whole row on a phone.
- Wide pages have room for more: past 1760px the size grid has eight columns instead of six, and a section's `columns` takes a `wide` count (`{ phone: 1, tablet: 2, desktop: 3, wide: 4 }`, up to 8 each), which keeps the `desktop` count when left out.
- A section without a heading carries on the grid above it, with the cards' gap between them rather than a section's, so rows of different shapes read as one page.
- With `hero.align: left`, the greeting sits at the top left, level with the top bar, and each tab shows its own name in the same place.
- A tile can draw its share as a pie (`summary.pie`, coloured by `color`). Pi-hole's ads blocked uses it, in red.
- A line chart's series can have a `color` of its own (`#hex` or `var(--token)`), so two lines that mean different things, like power used and solar, read apart.

- The calendar has a week. A calendar card that's narrower than the month and day side by side but tall enough, like a third of the overview's row or a phone, shows a few days side by side with the hours down the side: only the hours in use, squeezed to the card so it never scrolls up and down, events as blocks in their calendar's colour, all-day ones in a strip on top, today shaded with a line at the time now. Swipe or use the arrows for more days; Today brings it back. A meeting has a small Join button on its block, and tapping any event shows its time, place, calendar and Join, over the week so nothing moves. `view: week` or `view: agenda` on the widget holds it to one.
- `appearance.theme: system` follows the device over a wallpaper too: light glass when the phone or computer is in light mode, dark glass in dark mode, and the page turns when the device does (at sunset, say), without a reload. The light/dark switch in the top bar shows over a wallpaper then, and overrides it in that browser only; switching back to what the device says follows the device again. The wall display follows the screen with `system` and stays dark otherwise. `auto` is unchanged: dark glass over a wallpaper, as before.
- A wallpaper for each theme: `appearance.wallpaper: { light: …, dark: … }` (and the same in `wallpapers`, per tab). `dim` and `blur` take `{ light, dark }` too. The plain forms work as they did.
- Three more views for anything with pictures, chosen per widget with `view`. `coverflow` is Cover Flow again, rebuilt: the one in the middle faces you and the rest turn away in 3D, with reflections. `masonry` is a wall of pictures three rows high that you throw sideways; Immich's On this day uses it. `cards` is a stack of cards to deal through; Paperless's recent documents (each with its first page, title, sender and date) and Karakeep's saved links use it, and a saved link keeps its Archive button. All three follow the browser's own scrolling, with nothing redrawn as they move, have Previous and Next buttons and the arrow keys, and are a plain row when you ask for reduced motion.
- A reading pile (Karakeep's From your reading) can take any gallery view, and archiving still works from it.
- `config check` names a `view` a widget's card can't take, and the views it can.
- The demo's Home tab has the week's meal plan from Mealie under the house and the PC: real food photos, today first. Mealie is down in the demo's story, so the row is the plan it last sent, marked stale.
- The demo's Media tab has music: Navidrome's most played albums as a cover flow beside The year so far, in place of Requested. The ten albums are real ones whose covers are free to share (CC0, CC BY-SA or public domain), credited on the Credits page.
- The demo sets reminders. Ask it to tell you when Oppenheimer finishes downloading: it asks first, and after your OK the download finishes within a few seconds and the notice arrives, as a real one would.
- Long chats compact themselves instead of breaking. When the model's window is known, what's sent stays under about 70% of it: the oldest turns become a short summary (one tool-less call, cached for the next turns), the latest question always goes whole, and a quiet line in the chat says "Earlier messages summarised to make room". The page keeps the whole conversation. Within one answer, earlier lookups' results shrink when they pile up, and a request the model's server rejects as too long is sent once more cut right down, then answered in plain words instead of an error. `assistant.compact: false` turns it off.

### Changed

- Hacker News and RSS headlines are one column to scan: a small mark for where each story is from (its picture, the site's icon, else its first letter), the title on up to two lines, then the points, comments, site or source and how long ago. A card made two rows tall fills its height with as many stories as fit, so nothing is left empty at the foot.
- The thermostat's colour says what it's doing: warm orange for heat, blue for cool, teal for auto, a quieter shade while it's idle, grey when off. It used to be the page's accent colour for heat.
- `view: masonry` on a photos card, like an Immich album, keeps each photo's own shape and caption in the collage.
- A narrow calendar's day is its title: "Thursday 5 November" sits on the header line at the size of every card's title, with the arrows at the right where other cards keep theirs, so the cards in a row line up. Wide, the month and the day are title-sized on that line too. In the plain agenda the arrows step a day at a time.
- Mealie's meal plan (`week`) shows its photos landscape, the way food is photographed.
- Navidrome's Most played keeps album covers square: as a list, each row's cover is square instead of cut to a poster, and as any gallery view (`row`, `coverflow` and the rest) the covers stay square. It brings up to 10 albums, so a gallery has some to flip through; the list still shows the top five. A ranked card can say `aspect: square` for this.
- A widget that can't reach a service the page already shows as down is one problem, not two: with Mealie down and its meal plan stale, the line under the title says "Everything's running except Mealie" and asks "Why is Mealie down?" once, without "1 widget can't reach its service" or "What's wrong with Meal plan?" beside it.
- Liquid glass is clearer and reads as thick glass. The blur behind cards is 4px instead of 10, so the wallpaper shows through sharp and in colour; words stay readable because the tint thickens where they need it, now in dark too (a dark card over a bright part of the wallpaper gets a deeper smoky tint, as a light card over a dark part already got a whiter one). The edge has a bevel, soft light just inside the top and left and a faint shade at the bottom, in place of the sheen. Material after kubai087's glasswork (MIT).
- The page has one set of design foundations, and every card uses them. Chips and small buttons are one chip (32 high, one corner, 13px words; tonal, outline, chosen or quiet) and one button (28 or 36 high; quiet, tonal or solid), where there were a dozen styles: room and desktop part chips, All off, the vacuum, Pause, Updates, the suggestions on the overview and the AI tab, the camera tabs, a calendar's Join and the chat's Try again and New chat. Text sizes are eight steps instead of 26, card titles are bolder than the text under them again, corners follow one scale by role (cards and popovers, controls, chips, and artwork by its size), status dots are one size (legends a little larger), icons are 14, 16 or 18, and everything a keyboard reaches shows the same accent ring, the top bar's rings, the phone's dock and the chips included.
- Every widget is the same card. Whatever it shows, it sits in one glass card with the same background, corners, edge, shadow and padding, and its title row is the first thing inside it: the icon, the title, the note and the card's buttons at the far right, at one height, so titles line up across a row. Nothing floats on the wallpaper any more: Now playing, Recently added, On this day, an album, books, games, documents and From your reading are cards with their artwork inside, and their Previous and Next (and See archived, and the reading pile's tools) are small quiet buttons in the title row instead of over the picture or the wallpaper. A row of artwork scrolls to the card's edges and fades there, its first poster lined up with everything else. Pictures that should feel big (the stream playing, a flashback photo, a saved page, Daylight's sky) are a panel inside the card; the weather keeps only a faint tint of the sky. Coming up and other tiles with artwork are glass tiles with the poster beside the words. Tiles and cards are the same distance apart. Downloading is a card like Hacker News, each download a row inside its padding whose progress fills it from the left, round at the ends. Titles are one size and weight everywhere, in chat and on tiles too; a calendar's date and the weather's sky are headlines, not titles. Weather and the calendar keep their title for screen readers only, and start at the same padding as the cards beside them (the calendar's date no longer touches the card's edge); the thermostat names its room.
- Cards fill the height their row gives them instead of leaving an empty foot: Daylight's sky sits right under the next time and grows to fill the card, On this day's photos grow with a tall card, Downloading's rows share the height, a camera's picture grows a little into a taller card, and a stack of cards or a cover flow sits in the middle. A list (Updates, Most watched, Scheduled jobs and the like) keeps its own height instead of stretching to its row and growing an empty foot; the row lines up their tops. A row of photos fades at the card's edge rather than looking cut off. Cover flow opens with the one in the middle centred at every width (it used to sit off to the right). A stack of cards keeps its fan the right way round in a narrow card or on a phone, leans so the stack sits in the middle, and its Open and Archive buttons sit at the card's foot beside the words instead of over the page. Recent documents shows Paperless's icon.
- The top bar's popovers have the same padding as a card: the calendar's date and Today no longer touch the edge. A calendar wide enough for the month beside the day (the popover, or a large card) puts the month on the left, so a meeting's Join sits at the right edge instead of in the middle. The forecast, a ring's graph and a live activity take the same padding.
- An empty or unavailable card is the same card with a quiet middle: an icon and a line, centred, at about the height it has when full. Lists, cameras, the calendar, a thermostat that isn't reporting, the reading pile, Now playing, shelves and photos all say it this way.
- Chat speaks the page's language: its cards have the page's title and corners with a little less padding, replies are the size of a list's words, the suggestions under an answer are the same chips as on the overview and the AI tab, and drives in chat read "58°C now" as they do on the page.
- The numbers beside the chat are the overview's tiles, the same inset, size and graph. Big numbers (stats, charts, the thermostat, a schedule's next time) use the three number sizes.
- `header: false` on a section drops its cards' title bars on its own tab too, not only on the overview, so the house and the desktop look the same in both places.
- A meeting is the same blue everywhere: its ring, its countdown, the popover's Join and now the calendar's Join for the same meeting, a blue-tinted chip instead of a grey one. The blue is a little deeper in light mode so it reads on white glass, and the forecast's rain bars have their own named colour too.
- Artwork corners follow its size: small thumbnails (downloads, Most watched, the year so far, camera stills) are 6px, posters, covers, photos and reading cards in a row 12px, and a picture that fills a card (spotlight, an album, the photo mosaic, a camera) 16px. A thumbnail is no longer rounder than the poster beside it.
- In light mode, dark artwork panels (Now playing, a photo, reading cards) take the same lit edge and soft shadow as the white glass around them, so a row reads as one set rather than a checkerboard. From your reading turns light: the saved page fades to white under dark words.
- The top bar's rings are evenly spaced: every ring has the same room whatever its label says (a long one is cut short inside it), and the line between what's live and the system's rings takes no room of its own.
- A ring's graph popover looks as it did before: the bigger number, and the graph as wide as it was, with the card's padding and the newer times.
- An album (`view: album`, Immich's albums) is a carousel of its photos: large, each at its own shape, with the next one peeking. The one you're on is lit and says where and when, the title row counts where you are ("3 / 9") beside Previous and Next, and it moves by dragging, throwing, a finger or the arrow keys, each photo drifting a little inside its frame as it passes. With reduced motion it's a plain row with every caption showing. It fills its card at any width and grows with a taller row.
- A year heatmap (Viewing) in half a page or on a phone folds into two lines, half a year each with its months above, so the days stay big enough to read and the card fills.
- The wall's tiles keep their graph between the name and the number, so it no longer runs through "20 of 64 GB" or "37°C" at any screen size.
- Light mode keeps its chips and quiet buttons: Pi-hole's Most blocked and Pause, Updates, the container plates, the chat's Try again and New chat and the first-run choices had a white fill that vanished on white glass. Fills now follow the theme's ink, and a healthy status dot reads green in light mode.
- Times, dates and lengths of time read one way everywhere, and follow `format` and your language on what the server writes too (calendar times, "next" runs, "paused till", weather hours), not only on the page. A range is "8:25–8:50 AM" in the calendar and the meeting's ring alike; a heading date is in words with no "5th" ("Thursday 5 November"); small print uses `format.date`. A length of time is short in rings, chips and lists ("2h 37m", "50m", "3d", "5m ago", "41m left", the same on a stream's card and its ring) and long in sentences ("Powered on 3 years"). With `format.locale: auto`, the server follows the first browser to open the page, as it does for the time zone.
- A number and its unit are drawn one way: no space before ° and %, a thin one before a word, the unit muted and smaller in step with the number ("18%", "20.0°C", "58 GB"). Temperatures keep their letter (a PC part's chip says "42°C"); the weather's own degrees stay bare. The wall's forecast says "High 5° · Low -4°" like the page.
- Every progress bar on the page is drawn the same way now, where there were a dozen styles: fully rounded on one faint track, in three thicknesses, and coloured by one rule (a status or the thing's own colour first, then the leader of a set in the accent and the rest grey). Most watched takes its posters' colours like the race beside it, Who's watching and the activity popovers have thicker bars, the race's timeline matches its bars, and downloads keep their row-wide fill with a clear edge. The year in review, drive temperatures, the forecast's ranges and a schedule's day line follow the same sizes and track, and the day line now shows in light mode too.
- The context meter's hint past three quarters says Valet summarises the oldest messages by itself; a new chat is optional.
- A meeting's popover is plainer and compact: the title with "In 4m" or "Now · 20m left" beside it, the time, small initials and names on one line, a progress bar only while it's on, and one button that names the service ("Join Google Meet"). No icon tile.
- Rankings say how much, not how far along: the race and Most watched draw their bars with no track and squarer ends, the others in a quiet grey and only the leader in its poster's colour, and the race's names sit inside taller bars. Its month and what it measures moved to the title row.
- The race card has more presence: thicker rounded bars on a faint track, each in its poster's colour (the leader's the strongest; posters without much colour keep grey bars and the accent leader), larger posters and bolder names. Its timeline is a proper scrubber that fills as the year plays, with a clear play and pause button, and the arrow keys step a month at a time (Home and End jump to the ends).
- The chat's header is one line: the assistant's name, then the model and its context meter, whose place is kept so nothing moves when the numbers arrive.
- The context meter knows a local model's window by itself when its server's model list says it (`max_model_len`, `context_length`, as vLLM and llama.cpp do), so `assistant.contextWindow` is only needed when it doesn't.
- Shelves of covers use `focus`, a modern carousel, where they used Cover Flow or a spotlight: the artwork large in the middle, the ones either side peeking in smaller and dimmer, and the middle one's colours softly lit behind it. It snaps, a mouse can throw it, and a click on one at the side brings it to the middle. Recently added (Plex through Tautulli, Jellyfin, Emby), games, books, audiobooks and music use it.
- Rows of artwork (shelves, the documents desk, the row beside a spotlight) are built on Blossom Carousel: the browser's own scrolling and snapping, a throw with momentum on a mouse, Previous and Next buttons that name the row, and the arrow keys. Asking for reduced motion makes them jump instead of glide, and turns `focus` into a plain row.
- A live update that brings back the same things no longer redraws a row of artwork.
- Every carousel is now the same Blossom Carousel row, including the cameras' strip of events, which gains Previous and Next buttons on a larger screen, arrow keys, a mouse throw and a fade at whichever edge has more. `focus`, `coverflow` and `cards` share one way of moving by one; nothing about how any of them look or which `view` names work has changed.
- In light mode, the selected tab is a dark pill with a white icon, like dark mode's white one, instead of the accent colour.
- Light mode over a wallpaper is light on every card. A card over a darker part of the wallpaper used to turn dark with light text in liquid glass; now it keeps its light glass and dark text and thickens its white tint (and, in liquid glass, its blur) until the words read. Frosted light glass does the same.

### Fixed

- Light mode's service icons no longer vanish: a white logo (Karakeep) is drawn in the page's ink, and a pale one with colours of its own (Uptime Kuma) sits on a small dark plate. The same goes the other way in dark mode for black logos (Miniflux, Tailscale, Vaultwarden). It works for your own icons too, in the service list, Services, Updates, Containers and ⌘K.
- Scrolling past the house and the PC on a phone no longer stutters. The models look the same but ask far less of the browser: about 680 layers instead of 1,760 when both are on screen, none while they're off screen, and the house only draws the sides of furniture that face you. A live update that changes nothing the model shows no longer touches it.
- The house is simpler underneath, so scrolling past it is smoother still, on a phone and on a computer. It has half the pieces it had (about 240 drawn instead of 480): the small things on furniture (cushions, a duvet and pillows, a keyboard, a basin, a counter top) are drawn on its surface, legs and screens are single panels, plants are a pot and a bush, a wall two rooms share is drawn once, and a lamp's beam is one sheet that faces you. It looks the same at a glance, and rooms, lights and the robot work as before.
- The demo answers every question its page suggests, including "What's Spider-Man: Brand New Day about?", and a test keeps it that way.
- No flash of light before dark glass over a wallpaper on load: the page remembers whether it had a wallpaper and decides its theme before the first paint.
- On the day the clocks go forward or back, "Tomorrow" no longer shows as "Today" (or the day after as a weekday) on upcoming episodes, films and other dates.
- Two saves of the rules at once could leave rules.json half-written for a moment, and a config reload right then would start with no rules. Saves of the rules and the timeline now go one at a time.

## [0.1.8] - 2026-11-04

### Added

- Liquid glass, to try: `appearance.glass.material: liquid` swaps the frosted glass for a clearer one. The blur is lighter and keeps the wallpaper's colour, the edge is lit from the top left, there's a soft shadow and a sheen inside, and hovering a card brightens its glass. In light, a card over a dark part of the wallpaper turns dark with light text, and the cards in a row decide together. Frosted stays the default. Any browser can flip between the two in ⌘K (**Liquid glass**, under This device), and the demo can too.
- With liquid glass, asking your system for reduced transparency or high contrast makes every surface solid.

## [0.1.7] - 2026-11-04

### Added

- Online meetings from your calendar. Valet finds the meeting link in each event (Google Meet, Zoom, Microsoft Teams, Webex, Whereby, Jitsi, GoTo and a few more), and from ten minutes before a meeting until it ends the calendar's ring counts down ("in 4 min", then "Now · 20 min left") with a **Join** button. Two at once: the one on now leads and the ring says "+1".
- Meeting reminders: a minute before (or any list of times), one notification per meeting to your channels and to devices with notifications on. Tapping it on a device opens the meeting. Each is sent once, kept in `data/reminders.json`, so a restart never sends it again.
- Calendar rows show the meeting's service and a small Join button. ⌘K has **join meeting** (opens the next or current one) and **next meeting**; the assistant has `calendar_next_meeting`, and `calendar_upcoming` returns join links.
- `calendar.meetings`: `lead`, `remind`, `push` and `me` (your address, so meetings you declined are left out), or `false`. It works with no config.
- Calendars read time zones (a meeting set in New York lands at the right time anywhere), moved and cancelled occurrences of a repeating event, `DURATION`, monthly rules like "second Tuesday" or "last Friday", and leave cancelled events out.
- Integrations and plugins can say things at a set time with `reminders()`; a command can open a link with `open: true`; an activity can carry a `countdown` and a `link`, and a list row a `link`.
- The demo has an online meeting a few minutes away.
- Valet's docs in ⌘K: type what you're looking for ("wallpaper", "backups", "sonarr") and a **Docs** group under everything else offers the pages and sections about it, opening on askvalet.dev at the right heading. "docs" or "help" alone offers the main pages. The search runs on Valet's own copy of the docs, so it works offline, and on a read-only page too.

### Security

- Calendar text is other people's invitations: only an https link on a known meeting service becomes a Join button, its host is always shown, and the link is scanned without a backtracking regex. A notification opens a link only if it's https.

## [0.1.6] - 2026-11-04

### Fixed

- A config with a `notify:` block from before 0.1.5 (channels or insights, and no `webPush`) loads again. In 0.1.5 it stopped Valet from starting.

## [0.1.5] - 2026-11-04

### Added

- Backup health: one **Backups** card (`valet.backups`) with every backup job your services report, failed and overdue ones first, then the rest with when they last worked, their size and a small line of it run by run. A sudden drop or jump in size is flagged as worth a look. Overdue means no success within the job's schedule, `backups.expect`, or `backups.overdue` (26 hours). Going wrong and coming right are told once each, on the page, on the timeline and through `notify.channels`, checked every 15 minutes even with the page closed. Ask "are my backups ok?", or type **backups** in ⌘K.
- Backrest, Kopia, Duplicati, Proxmox VE, Proxmox Backup Server, Home Assistant (its automatic backups), TrueNAS (cloud sync and replication) and Healthchecks (checks named for a backup) report their jobs to it. Integrations and plugins join with `backups()`, and a `service()` with `backups` and `backupGet`.
- A wall display at `/wall` (and **Wall display** in ⌘K): a full-screen page for a wall tablet or a spare monitor, with the time and weather large across the top and the cards you pick below, sized to fill the screen. It's its own page in the config, `wall:`, written like `layout`, with pages that take turns (`every`, a touch holds one for `pause`). Left out, it shows your services and what's playing or downloading. It never acts, whoever is signed in: no chat, ⌘K, buttons or links. It dims nearly to black from sunset to sunrise (or set times), keeps the screen awake where the browser allows, and hides the pointer.
- `wall.token`: pair a screen that can't sign in by opening `/wall#key=<token>` once. That browser can read the wall's cards and nothing else.
- The weather card knows today's sunrise and sunset (`sun`), which the wall dims by.
- The demo has three wall pages.
- Valet as an app: add it to a phone's Home Screen or install it on a computer, and it opens in its own window with Valet's icon and your title. When the server can't be reached it says so, instead of the browser's error page. See [Valet as an app](https://askvalet.dev/start/app/).
- Notifications on this device, from ⌘K: Valet's own push notifications, with no ntfy or Telegram needed. Everything that goes to your channels (reminders, rules, `live.notify` with `push: true`, insights) goes to these devices too, and a notification opens the tab it's about. On iPhone and iPad it needs Valet on the Home Screen, and the switch says so. `notify.webPush` sets the contact and push services; it's on by default and sends nothing until a device turns it on.

### Security

- The service worker caches only the "can't be reached" page, never the page, its data or anything behind sign-in. Turning notifications on needs what a button needs. Each notification is encrypted for its browser and signed with Valet's own key, kept in `data/vapid.json` (0600), and Valet posts only to the browsers' push services. The CSP names `worker-src 'self'` and `manifest-src 'self'`.

## [0.1.4] - 2026-11-04

### Security

- The copy of the config kept for undo (`config.yaml.previous`) is readable only by Valet's user, like the config itself.

### Added

- What you take off the page leaves as dust: archiving a saved link, clearing finished to-dos, removing a rule or a torrent, unpinning a card, **Not now** on an approval and dismissing the year in review. It comes apart from the left and drifts off while its room closes. Lists that change by themselves still just change, and reduced motion gets a plain fade.
- A context meter in the chat: a small pie beside the model's name, from the tokens the model reported for its last step, with the numbers on hover and a fresh chat offered when it's nearly full. Known Claude models know their window; `assistant.contextWindow` sets it for anything else.
- Sounds, off by default: `appearance.sounds: { enabled, volume }`, made in the browser with no files, for a switch, something done, a "not now", a notice, a message sent and something taken off. ⌘K turns them on or off for one browser.
- Small touches: switches on a spring, a tick on an approval's button, the send arrow lifting out as the stop square arrives, notices that swipe away, the copy icon drawing its tick, posters that lean from the pointer, and Desk and List sliding their pill.
- GitHub repositories: a `traffic` widget and tool for your own repos, with views, visitors, clones and where visitors came from over GitHub's last 14 days. It needs a token that can push to the repo.

### Changed

- The chat's working orbs: a sphere of orbiting particles while it waits for the first words, a sweeping globe while it thinks, a constellation for a lookup and a rolling wave for an action.
- A config diff, the assistant's included, shows each change with a line either side and folds what's unchanged between two changes, rather than every line from the first change to the last. A list written one short entry to a line (`- { widget: a, size: large }`) gets new entries written the same way.

### Fixed

- To-do list: ticking something off on the page works: the switch now says which item it is.
- The chat's send button over a wallpaper is a white square with a dark arrow again; the arrow had gone white on white.
- "Thinking" no longer starts at -0.0s.
- A config edit that replaced or removed the first key of a list entry (a section's `title`, say) no longer drops its `- `, which turned the entry into part of the one above.

## [0.1.3] - 2026-11-03

### Added

- Proxmox VE, Speedtest Tracker, Syncthing, Backrest and Healthchecks.io are full integrations. Proxmox shows every node and guest with its CPU, memory and uptime and the storage pools by fill, and can start, shut down or reboot one guest. Speedtest Tracker charts the last days and can run a test. Syncthing shows folders and devices, out of sync first, and can rescan a folder. Backrest shows each plan's last backup and the next, and can run one now. Healthchecks shows each check with its last ping, and can pause and resume one. Everything that changes something asks first, and their old `status` widget and settings still work.
- Mealie and Tandoor are full integrations: this week's meal plan from today, a recipe of the day with its photo, and new recipes. The assistant searches and reads recipes and adds to the shopping list, asking first.
- Komga and Kavita: continue reading with covers and how far along, what's next in a series (Komga) and what was added lately. The assistant searches the library and says what you're reading.
- Miniflux: the unread articles as a pile to step through (archiving one marks it read), unread per feed, and starred. The assistant searches and reads entries, and marks them read or stars them, asking first.
- Jellyfin, Emby, Navidrome and Audiobookshelf are full integrations: what's playing (with its ring in the top bar), what you're partway through and what's new, with posters and covers. Navidrome adds recently and most played and albums to rediscover; Audiobookshelf, books in progress and your listening this week. The assistant can search each library, and stop a Jellyfin or Emby stream after asking. Existing configs keep working, `status` widget included.
- Rules: standing instructions like "when a download finishes, tell me and pause the rest" or "every morning at 7, if anything is down, tell me". Set up in chat with one approval, whose card names the trigger by the card's title and the action in its tool's own words, then run every half minute with no model. A rule runs one integration tool (never the config, Valet's own tools, plans, pins or MCP), is checked again against `assistant.access` before every run, waits out a cooldown, and pauses itself after three failures. Every run goes in the activity log, the timeline and your notifications. `valet.rules` lists them with Pause and Remove.
- List rows can carry their own buttons.
- Plain commands in ⌘K, run by rule with no model: "pause downloads", "lights off", "what's playing", "pause ads 10 min", "stop plex". Typed exactly, Enter runs one at once: something that looks shows its card, anything that changes something shows the approval card first. A half-typed command is offered below Ask, two that match are both shown, and when nothing matches Enter asks the assistant. They follow the chat's access levels and are logged as `by command`; with no assistant they run page actions and tools that only look. qBittorrent, Pi-hole, Plex (Tautulli), Home Assistant (every light, switch and scene it may control, by name), Seerr, the PC's presets, Sonarr and Radarr, Prowlarr, changedetection.io, Docker and the to-do list have them, and plugins can add their own (`commands`).
- Pi-hole's and Prowlarr's status tools answer with their cards.

### Changed

- `assistant.access.valet` defaults to `control`, which setting up a rule needs. `valet: write` keeps reminders and turns rules off.
- Turning a light on or off, or sending the vacuum, from chat answers with the floor plan as it is now. Pausing or resuming downloads answers with the downloads card.
- The docs say what the code does: which `${NAME}` values are redacted, which keys the config tools leave alone, that a sandbox has no MCP server, which integrations take `insecure`, and Frigate's options.

## [0.1.2] - 2026-11-03

### Changed

- Pausing Pi-hole from chat answers with its chart, now showing the pause and its countdown.
- A config edit that can't be applied is flagged on read-only pages too, without the error itself, which stays with people who can change things.
- The MCP server reports Valet's real version.
- The image no longer carries the README's pictures: 165 MB again.

## [0.1.1] - 2026-11-03

### Added

- Valet as a read-only MCP server (`mcpServer`): your own AI client can look at your homelab through Valet's read tools, behind its own token and access, with results redacted and every call logged.
- The welcome card lists the services it recognises running on the machine, through a read-only Docker socket proxy, each with the lines it takes. With an assistant that may edit the config, one click or "What do you run?" sets them up in chat.

### Changed

- A config edit that can't be applied now says so on the page, with the error, until the next good save. Before, only the log said.
- The top of the overview takes less room.
- The demo is honest about what Valet can do: it explains why a service is down but doesn't pretend to restart it (Valet reads Docker through a read-only proxy). Approvals are shown with pausing Pi-hole and stopping a stream instead, which real Valet does.
- The docs and README no longer claim actions Valet doesn't have, and say plainly which changes ask first: anything the assistant does.
- Saving the config no longer flashes the page empty: cards keep what they show until the new answers arrive.
- A new wallpaper always shows after a save, even when the new file has the same timestamp as the old one.
- Local AI and PC read a published JSON format, so they work with your own endpoint: only `/api/live` is needed for Local AI, the PC's screen preview is optional, and a field that doesn't fit is named in the error. `examples/local-ai/` serves Local AI's format from nvidia-smi and Ollama.
- ROADMAP.md is gone; the changelog says what shipped.
- The year-in-review link waits until there's a story: a near-empty install doesn't offer it.
- The quick start creates `.env` before `docker run` needs it.
- The demo's model shows "(demo)" beside its name, since it's scripted.

## [0.1.0] - 2026-11-03

The first public version.

### Security

From an audit before the first release. Everyone signed in has to sign in once more, because sessions are signed differently now.

- OpenID Connect: the cookie that starts a sign-in could be used as a session, which gave anyone full access. Everything signed now says what it's for.
- Previewing a config edit could send a `${NAME}` to any address without asking. A preview now contacts nothing; `config_try` fetches, and asks first.
- A secret now only goes to hosts it already goes to, judged on the resulting file.
- Approvals are signed by the server. Plan cards use each tool's own words, and a vague name is refused rather than matched to the first thing it fits.
- `/api/confirm` checks input and the read-only rule. The image proxy passes an exact list of types and keeps its own policy.
- Hostile feeds, oversized replies and redirects to another host can no longer stall Valet, fill its memory or carry a key away.
- An unverified email can't be who signs in through OpenID Connect, however the name is picked. A redirect to another host never carries a body. A card's link doesn't count as somewhere its key may go.
- A config edit that reaches a new address (a wallpaper, an embed, a service) says so on its approval card. A key under a section that didn't exist yet no longer lands at the top of the file.
- Sign-ins and failures are logged. Passwords are hashed to OWASP's floor for scrypt, and older ones are rehashed at the next sign-in. HSTS is sent. Release images carry provenance and an SBOM.

### Added

- Live cards, tabs and layout from one YAML file, with 185 integrations.
- An optional assistant with per-integration access and an approval for every change.
- `view`, to draw any numbers as any chart and any pictures as any gallery, including `coverflow` and `album`.
- `rows`, so a widget can span rows.
- A year in review, written from your services' own numbers.
- `sandbox: true`, which saves nothing and gives each visitor a private copy.
- A demo that runs entirely in the browser, built with `npm run demo:static`.
- Docker images for amd64 and arm64, published on each release.
- The year in review ends on your card: no more "The Generous Seeder" style personalities.
- A config edit from chat that has to reprint only rewrites the entry it changes, in the file's own brace style; it used to reformat the whole file.
- Live activities as rings in the top bar, configured under `live`.
- `npm run test:hostile`, in CI: a model that is entirely the attacker's, against every guardrail. `npm run eval:inject` runs poisoned content past your own model.
- `npm run test:exposure`, in CI with `npm audit`, a secret scan of all of history, and CodeQL once the repo is public.
- The assistant answers from Valet's own docs, can change the look as well as the page from chat, undoes its last save, and writes up a bug as a filled-in GitHub issue.
- changedetection.io as a full integration: each watch with what it last saw and what changed, failures first, and assistant tools to read, add, check and remove watches.
- Plain-English approval cards for every action that changes something.
- 3D models of the home and the PC, cameras, a thermostat and a calendar.
- MCP servers as assistant tools, and single-file community integrations.

[Unreleased]: https://github.com/askvalet/valet/compare/v0.10.1...HEAD
[0.10.1]: https://github.com/askvalet/valet/compare/v0.10.0...v0.10.1
[0.10.0]: https://github.com/askvalet/valet/compare/v0.9.3...v0.10.0
[0.9.3]: https://github.com/askvalet/valet/compare/v0.9.2...v0.9.3
[0.9.2]: https://github.com/askvalet/valet/compare/v0.9.1...v0.9.2
[0.9.1]: https://github.com/askvalet/valet/compare/v0.9.0...v0.9.1
[0.9.0]: https://github.com/askvalet/valet/compare/v0.8.3...v0.9.0
[0.8.3]: https://github.com/askvalet/valet/compare/v0.8.2...v0.8.3
[0.8.2]: https://github.com/askvalet/valet/compare/v0.8.1...v0.8.2
[0.8.1]: https://github.com/askvalet/valet/compare/v0.8.0...v0.8.1
[0.8.0]: https://github.com/askvalet/valet/compare/v0.7.0...v0.8.0
[0.7.0]: https://github.com/askvalet/valet/compare/v0.6.3...v0.7.0
[0.6.3]: https://github.com/askvalet/valet/compare/v0.6.2...v0.6.3
[0.6.2]: https://github.com/askvalet/valet/compare/v0.6.1...v0.6.2
[0.6.1]: https://github.com/askvalet/valet/compare/v0.6.0...v0.6.1
[0.6.0]: https://github.com/askvalet/valet/compare/v0.5.0...v0.6.0
[0.5.0]: https://github.com/askvalet/valet/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/askvalet/valet/compare/v0.3.0...v0.4.0
[0.3.0]: https://github.com/askvalet/valet/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/askvalet/valet/compare/v0.1.8...v0.2.0
[0.1.8]: https://github.com/askvalet/valet/compare/v0.1.7...v0.1.8
[0.1.7]: https://github.com/askvalet/valet/compare/v0.1.6...v0.1.7
[0.1.6]: https://github.com/askvalet/valet/compare/v0.1.5...v0.1.6
[0.1.5]: https://github.com/askvalet/valet/compare/v0.1.4...v0.1.5
[0.1.4]: https://github.com/askvalet/valet/compare/v0.1.3...v0.1.4
[0.1.3]: https://github.com/askvalet/valet/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/askvalet/valet/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/askvalet/valet/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/askvalet/valet/releases/tag/v0.1.0
