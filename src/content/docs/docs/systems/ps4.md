---
title: "PlayStation 4"
description: "ROM folder, file types, emulators and BIOS files for PlayStation 4 on HippOS."
editUrl: false
---

<aside class="infobox">
<div class="infobox-art" style="background-image:url(/docs/art/worlds/ps4.webp)"><img src="/docs/art/logos/ps4.svg" alt="PlayStation 4"></div>
<table><tr><th>Type</th><td>console</td></tr><tr><th>Manufacturer</th><td>Sony</td></tr><tr><th>ROM folder</th><td><code>/userdata/roms/ps4/</code></td></tr><tr><th>File types</th><td><code>.ps4</code></td></tr><tr><th>Released</th><td>2013</td></tr><tr><th>Runs on</th><td>PC</td></tr><tr><th>Default</th><td>shadPS4</td></tr></table>
</aside>

## About

The PlayStation 4 is a console by Sony. On HippOS it runs on PC, with shadPS4 as the default emulator.

## Getting ROMs

Put your files in `/userdata/roms/ps4/`. See [Adding ROMs](/docs/adding-roms/) for ways to copy them to HippOS.

After adding games: **Main Menu** → **Game Settings** → **Update Gamelists**.

## Emulators

| Emulator (★ default) | About | PC | Pi / ARM |
|---|---|:-:|:-:|
| **[shadPS4](https://shadps4.net/)** | Early PlayStation 4 emulator. Many games don't run yet.<br><small>**Formats:** all · **BIOS:** none</small> | ★ |  |

## Game folders

Put each game in its own folder ending in `.ps4`, with the game's `eboot.bin` either straight inside it or in a title ID subfolder, for example `Game.ps4/CUSA12345/eboot.bin`.

## Updates

Put the update next to the folder that holds `eboot.bin`, named the same with `-UPDATE` or `-patch` on the end, for example `Game.ps4/CUSA12345-UPDATE`. shadPS4 loads it on top of the game.

## DLC

Put DLC in `/userdata/roms/ps4/DLC/` in a folder named after the game's title ID, one folder per DLC inside it, for example `DLC/CUSA12345/<DLC folder>`. DLC inside the game's own folder isn't found.

## Patches

Some games need patches from the shadPS4 patch repositories to be playable. In desktop mode, open the shadPS4 launcher, download the patches and tick the ones you want. Games started from EmulationStation use the same patches.



<p class="categories">Categories: <a href="/docs/systems/#consoles">Consoles</a> · Sony</p>
