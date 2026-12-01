# Poggy Screens

Screens players place in the world for RedM.

A player puts up a screen, gives it slides (words, pictures, video with sound) and everyone nearby sees the same thing at the same moment. Staff can schedule shows that start at set times of day: a picture house, a notice board, a saloon stage.

---

## Contents

1. [Features](#features)
2. [Requirements](#requirements)
3. [Installation](#installation)
4. [Commands](#commands)
5. [The screens panel](#the-screens-panel) and [the editor](#the-editor)
6. [Slides](#slides)
7. [Video and sound](#video-and-sound)
8. [Shows](#shows)
9. [Media packs](#media-packs)
10. [Permissions](#permissions)
11. [Configuration](#configuration)
12. [The look](#the-look)
13. [Database](#database)
14. [Troubleshooting](#troubleshooting)
15. [Files](#files)

---

## Features

- **Real screens in the world.** Four shapes (landscape, portrait, square and a wide banner), each in three sizes, as a painted board lit by the sun and lamps or (landscape only) as a glowing screen.
- **Nine styles.** Put a screen in a timber board, a billboard on posts, a gilt or dark wood frame, a poster board, an easel, a hanging sign, a cloth banner between poles or a theatre front with bulbs. They have depth and a back, and are solid.
- **Lights you can see.** A plain light, or a fitting on the style: gooseneck lamps, a picture light, a hanging lantern or footlights.
- **Slides.** Words in your own colours or over a background picture, pictures, and video. A screen plays its slides in a loop.
- **In step for everyone.** Every player near a screen sees the same slide and the same moment of a video, including players who walk up later.
- **Video with sound.** The sound gets quieter as you walk away and stops at the screen's range. Each player can set their own volume.
- **Shows.** A video or picture that starts on a screen at set times of the real day, or every so many minutes, with an optional notice to nearby players.
- **An editor.** Build the playlist, choose shape, size, style, kind, light and range, and move and turn the screen while you watch it change in the world.
- **Permissions.** Who may place screens, who may change other players' screens, who may schedule shows, and how many screens each character may have.
- **Media packs.** Pictures and videos come from pack resources you add to the server, with no server restart. A pack can be limited to some jobs, characters or permission groups.
- **A pack maker in game.** Staff give a link to a picture with `/screen pack` and it becomes a picture screens can show, a few seconds later, for everyone.

## Requirements

| Resource | Why |
|---|---|
| `poggy_core` 0.28.0 or newer | The framework layer, the settings hub and the editor's look. Start it first. |
| `oxmysql` | Saves the screens. |
| `poggy_screens_props` 0.4.0 or newer | The screen models. Without it nothing is shown; with an older one, words on portrait, square and banner screens are stretched to the screen's shape. |
| A media pack, for example `poggy_screens_pack_basics` | Pictures and videos. Words work without one. |
| `poggy_screens_pack_live` | Only for the pack maker (`/screen pack`): it holds the pictures made in game. |

Works on VORP, RSG and QBCore RedM through Poggy Core.

## Installation

1. Put `poggy_screens`, `poggy_screens_props` and your media packs in your resources folder.
2. In `server.cfg`, after `poggy_core` and `oxmysql`:

```cfg
ensure poggy_screens_props
ensure poggy_screens_pack_basics
ensure poggy_screens_pack_live
ensure poggy_screens
```

3. Restart the server. The database tables are made for you; there is nothing to import.

A media pack added later needs **no restart**: put its folder in resources, then type `refresh` and `ensure <folder name>` in the server console. New screen models (`poggy_screens_props`) do need a full server restart.

## Commands

The command name is set in the config (`Config.Command`, `screen` by default).

| Command | What it does |
|---|---|
| `/screen` | Opens the screens panel: everything below, without typing. See [The screens panel](#the-screens-panel) |
| `/screen edit` | Opens the editor for the screen you stand beside |
| `/screen new` | Opens the editor for a new screen, even beside an existing one |
| `/screen place [s\|m\|l] [glow\|lit]` | Puts a screen up at once, without the editor |
| `/screen say <words>` | The screen shows just these words |
| `/screen add text <words>` | Adds a slide of words |
| `/screen add picture <pack/name> [seconds]` | Adds a picture slide |
| `/screen add video <pack/name> [times]` | Adds a video slide (and how many times it plays) |
| `/screen time <seconds>` | How long each slide stays |
| `/screen clear` | Takes every slide off |
| `/screen lamp` | Lamp on or off |
| `/screen range <metres>` | How near a player must be to see and hear it |
| `/screen size <s\|m\|l>` / `/screen kind <glow\|lit>` | Change the screen itself |
| `/screen move` | Brings the screen in front of you |
| `/screen remove` | Takes the screen down |
| `/screen media` | Lists the pictures and videos on this server |
| `/screen sound <0-100\|on\|off>` | Your own volume for screens |
| `/screen show ...` | Schedule shows: see [Shows](#shows) |
| `/screen pack` | Staff: opens the pack maker. See [The pack maker](#the-pack-maker) |
| `/screen info` | How many screens there are and how many are drawn near you |
| `/screen rt <number\|off>` | A test on your own game only: what the game's words are pointed back at after the screens are drawn (`Config.Draw.ResetTarget`) |
| `/screen help` | The list above, in game |

The words after `/screen` are shortcuts: players never need them. Everything except `media`, `sound`, `info`, `pack` and `help` works on the nearest screen you are allowed to change, within a few metres.

## The screens panel

Type `/screen`. One panel holds everything a player does with screens:

- **Screens**: *Place a new screen*, *Edit the screen beside me*, then **My screens** (with how far away each is, and *x of 3* when there is a limit) and the screens near you that you may change. A screen in reach has **Edit**; one farther off has **Show the way** (a route on the map) and, for your own, **Bring here** (moves it in front of you). **Remove** asks you to press twice.
- **Media**: the pictures and videos you may use, by kind. **Put on a new screen** opens the editor for a new screen already showing it.
- **Settings**: your own screen sound, how many screens there are, and for staff the pack maker.

How far the panel looks for other players' screens is `Config.Screens.HomeNearby` (60 metres). Your own screens are always listed.

## The editor

Open it from the panel, or stand beside a screen you may change and press **G** (Edit screen).

The panel sits at the bottom right so you can see the screen. Hold a mouse button anywhere off the panel to look around.

- **Slides**: the playlist. Add words, a picture or a video; press a slide to change it; use the arrows to reorder and the cross to delete. While a slide is selected the screen shows that slide, so you see what you are doing.
- **Screen**: shape, size, style, kind, light, range, and where it stands. The arrows move it left and right, nearer and farther, lower and higher, and turn it. Turn the mouse wheel over a value to change it; hold Shift for bigger steps.
- **Shows**: only for players who may schedule shows, and only on a screen that is already placed.

**Place** or **Save** sends it to the server; **Cancel** (or Escape) drops your changes. **Remove** asks you to press twice.

## Slides

| Slide | What you choose |
|---|---|
| Words | The words, typed as they will stand: Enter starts a new line (up to 10). Pick a lettering for the slide and a size for each line (*Fits itself*, or Tiny to Colossal). A size is the same height in the world on every screen, so a Large line on a small poster and on a billboard is the same size; a line too long for its screen wraps, then shrinks. Click a colour to paint every letter, or select some letters first to paint only those. Open **Symbols** to write a symbol in among the letters (it takes a colour like a letter does). Then the background colour or a background picture, whether the words sit left or centre and top, middle or bottom, and how long the slide stays. A line too long for the screen wraps and shrinks to fit. |
| Picture | A picture from a media pack, and how long it stays. |
| Video | A video from a media pack, and how many times it plays. A video always plays its full length. |

A slide whose picture or video is not on the server shows a plain "Missing media" card for a few seconds and the playlist moves on.

## Video and sound

A video is a run of pictures flipped quickly, made by the pack tool; there is nothing to set up. Sound is played for each player by their own game, in step with the picture.

- Sound is loudest beside the screen and fades to nothing at the screen's range.
- A player hears at most three screens at once (the loudest); change it with `Config.Sound.MaxAtOnce`.
- Each player sets their own volume with `/screen sound 0` to `/screen sound 100`.

## Shows

A show is a video or picture that starts on a screen at set times of the **real** day (server time), then the screen goes back to its own slides.

- In the editor: the **Shows** tab. Choose what plays, name it, choose "at set times every day" (for example `18:00, 21:30`) or "every so many minutes", and optionally how many minutes before the start nearby players are told.
- By command, beside the screen:
  - `/screen show add basics/last_train daily 18:00 21:00 notice 5`
  - `/screen show add basics/last_train every 30`
  - `/screen show list` and `/screen show remove <number>`

A player who walks up during a show joins it at the right point. Removing a show that is playing stops it.

## Media packs

Pictures and videos are not typed in as web addresses: the game can only show files that are part of the server. They come in **media packs**, small resources you drop in and start. `/screen media` lists what your server has; each item is named `pack/name`, for example `basics/last_train`.

To add a pack: put its folder in resources, then type `refresh` and `ensure <folder name>` in the server console. No restart needed. Add the `ensure` line to `server.cfg` too, so it loads after the next restart.

A broken pack never stops the script. It is named once in the server console, in plain words, and left out. See the help page *Media packs*.

### Who may use a pack

Everyone can always watch what is on a screen. A pack can say who may **put** its pictures and videos on a screen of their own: some jobs (with a lowest rank), some characters (by full name or character id) or some permission groups. Admins always may. The website pack maker asks "Who may use this pack"; by hand it is `"allow"` in `pack.json`:

```json
"allow": { "jobs": [ { "job": "sheriff", "rank": 0 } ], "characters": [ "John Marston" ], "groups": [ "admin" ] }
```

Put it at the top of `pack.json` for the whole pack, or inside one item for that item alone (the item's own wins; `"allow": {}` on an item means everyone). Leave it out and the pack is for everyone.

- A player only sees media they may use in the editor and in `/screen media`, and the server refuses to save a slide or a show that uses media they may not.
- A slide already on a screen stays when someone else edits that screen.
- An `allow` with a mistake in it is named in the server console and treated as admins only, never as everyone.

### The pack maker

`/screen pack` opens a window for admins and anyone you list in `/poggy` → Poggy Screens → **Media**. It needs the resource `poggy_screens_pack_live` started.

1. Paste a link to a picture (`http://` or `https://`; PNG, JPG, WebP, GIF or BMP).
2. Give it a short name and a title, choose the quality, whether it is offered as a slide background, and who may use it.
3. Press **Make picture**. A few seconds later it is in everyone's game as `live/<short name>`. No restart.

The window also lists the pictures made this way, each with a remove button.

Good to know:

- The **server** fetches the link, not the player's game. Links to this machine or to a home or office network are refused, and so is anything that is not a picture or is larger than `Config.Packs.MaxDownloadMB`.
- The picture keeps its own shape: a tall poster stays tall. On a picture slide you choose whether it fills the screen or shows whole.
- To make it live, Poggy Screens stops and starts `poggy_screens_pack_live` and nothing else. Screens showing one of its pictures show "Missing media" for a few seconds while that happens.
- Every player downloads these pictures when they join: at most 74 KB each at 512 x 288, 295 KB at 1024 x 576. `Config.Packs.MaxPictures` caps how many there can be.
- Each picture made or removed is written to the server console with who did it and the link.
- If a new picture shows "Missing media" until the next server restart, set `Config.Packs.UseRefresh = true` and add `add_ace resource.poggy_screens command.refresh allow` to `server.cfg` (use your folder name if you renamed `poggy_screens`).
- When you update `poggy_screens_pack_live`, copy the new files over the old folder. Do not delete it first: `live.json` and `stream/` are your server's pictures.

## Permissions

Set in `/poggy` → Poggy Screens → **Permissions**, or in `config.lua`.

| Setting | What it decides |
|---|---|
| Who may place screens | Everyone, only listed jobs and characters, or staff only |
| Jobs that may place | A job and the lowest rank that may |
| Characters who may place | Character ids, whatever their job |
| Screens per character | The most one character may have up (0 = no limit) |
| Jobs / characters who may change any screen | Change or remove screens they do not own |
| Jobs / characters who may schedule shows | On screens they can change |
| Jobs / characters who may use the pack maker | Make pictures in game with `/screen pack` (under **Media**) |

A screen's owner can always change and remove it. Admins can always do everything and are not limited. The server checks every action again; nothing a player's game sends is trusted.

## Configuration

Everything is in `config.lua` and in `/poggy`. The main groups:

- `Config.Command`: the command's name.
- `Config.Place`, `Config.Manage`, `Config.Shows`: permissions and limits.
- `Config.Packs`: the pack maker: on or off, who may use it, the largest file it fetches, how many pictures, whether the sharper quality may be chosen.
- `Config.Screens`: what a new screen starts as, the range limits, how far a screen may be put.
- `Config.Slides`: how many slides, how long they may stay.
- `Config.Draw`, `Config.Night`, `Config.Lamp`: drawing distance, dimming glowing screens after dark, the lamp.
- `Config.Sound`: sound on or off, volume, how many screens are heard at once.
- `Config.Screens.Collision`: whether frames, billboards, easels and the like are solid.
- `Config.Colours`: the colours offered in the editor.
- `Config.Fonts`: the letterings offered in the editor (only Poster has been checked in game; remove any that show no words). Each has a name, the game's number for it, and how many of its letters cross a screen at normal size (raise that if long lines run off the edge in that lettering).

Words players read are in `translations.lua`.

## The look

The editor is drawn with Poggy Core's screen kit and follows the theme you chose in `/poggy` → Poggy Core → Theme. Players can size it with `/poggyui`.

## Database

Two tables, made when the script starts: `poggy_screens` (the screens) and `poggy_screen_shows` (the shows). To manage the database yourself, set `PoggyCoreConfig.Sql.AutoInstall = false` in `poggy_core/config.lua` and import `sql/install.sql`.

## Troubleshooting

| What you see | What to check |
|---|---|
| Nothing appears where a screen was placed | `poggy_screens_props` must be started, and the server restarted since it was added. |
| A screen is a board with no picture | You can see at most six screens of one shape, size and kind at once; the nearest six are drawn. Or you are outside its range. |
| "Missing media" | The slide's pack is not started, or the item was renamed. `/screen media` lists what is there. |
| A picture or video is not in my list | Its pack is limited to some jobs, characters or groups. See [Who may use a pack](#who-may-use-a-pack). |
| "The pack maker needs the resource poggy_screens_pack_live" | Add that resource and start it: `refresh`, then `ensure poggy_screens_pack_live`. |
| A picture made in game shows "Missing media" for good | See `Config.Packs.UseRefresh` under [The pack maker](#the-pack-maker). |
| A video has no sound | The pack's sound file must be `.ogg` or `.webm`. Check `/screen sound` is not 0. |
| Words sit off-centre for everyone | Set `Config.Draw.TextAspect` (see its note in the config). |
| Names or statuses over players show up on a screen | `Config.Draw.ResetTarget` must be `0` (as shipped). |
| A glowing screen is too bright at night | Lower `Config.Night.Percent`, or use the painted board kind. |

## Files

```
poggy_screens/
  fxmanifest.lua
  config.lua            settings
  translations.lua      every word players read
  shared/               the rules both sides use, and the pack maker's checks
  client/               drawing, sound, the command, the editor and the pack maker's window
  server/               saving, permissions, media packs, shows, the pack maker
  sql/install.sql       the database tables (run for you)
  ui/                   the editor page (built)
  docs/                 /poggy data and help pages
```
