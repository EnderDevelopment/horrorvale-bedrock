# HorrorVale Bedrock 26.70 - Minecraft Bedrock Horror Add-On

HorrorVale Bedrock 26.70 is a horror add-on for Minecraft Bedrock Edition built as a matched pair of packs: a behavior pack (`TerrorNocturno_BP`) and a resource pack (`TerrorNocturno_RP`). It adds a custom hostile mob, **El Vigilante** (`terror:watcher`), a tall stalker monster that hunts players at night in survival mode, together with scripted night ambience (whisper messages on the action bar, cave sounds, distant screams) and a jump-scare reaction when the creature lands a hit. The mob's stats, AI goals, and night-only spawn rules are defined in JSON, the ambience and jump scare run on the stable Script API (`@minecraft/server` 2.9.0), and all audio uses vanilla Bedrock sound IDs, so no custom sound files are needed. The mob uses a placeholder humanoid visual; drop your own PNG into the resource pack's `textures/entity/` folder to give it a custom look.

## Features

- Custom entity `terror:watcher` (El Vigilante): 40 HP, 7 melee attack damage, full knockback resistance, 0.6 x 1.9 collision box.
- Stalker AI: spots and targets players up to 48 blocks away (line of sight required), chases faster while attacking, retaliates when hurt, otherwise strolls and watches nearby players; despawns from distance like vanilla monsters.
- Scream on sight: when it acquires a target, it plays a screaming sound (`mob.warden.screaming`) to all players within 24 blocks.
- Night-only natural spawning: Overworld surface, light level 7 or lower (adjusted for weather), groups of 1-2, max 2 on the surface, spawn weight 40, Normal or Hard difficulty.
- Spawn egg available in creative ("El Vigilante Spawn Egg") and `/summon terror:watcher` support.
- Scripted night ambience (Overworld, night defined as ticks 13000-23000): roughly every 20 seconds each player has a 35% chance to receive a random whisper message on the action bar plus an `ambient.cave` sound; roughly every 60 seconds each player has a 20% chance to hear a distant scream (`mob.warden.sonic_boom`).
- Jump scare: if El Vigilante hits a player at night, the victim sees "IT SAW YOU." on the action bar, hears `mob.warden.attack`, and a smoke particle burst spawns on them.
- No experimental toggles required: entity JSON uses format 1.21.0 and the script uses the stable `@minecraft/server` 2.9.0 module.

## Install

1. Get both pack folders from the repository: `TerrorNocturno_BP` (behavior pack) and `TerrorNocturno_RP` (resource pack).
2. Generate your own UUIDs and replace every `uuid-placeholder` in both `manifest.json` files (three in the BP: header plus two modules; two in the RP: header plus one module) so the packs import correctly and stay unique.
3. Package: compress each folder as a `.mcpack`, or both together as a `.mcaddon`. Alternatively, copy the folders directly into `development_behavior_packs` and `development_resource_packs` inside your `com.mojang` directory.
4. Import: open the `.mcaddon` or `.mcpack` file with Minecraft Bedrock Edition (double-click on Windows; open with Minecraft on Android/iOS; use your platform's add-on import on consoles).
5. In your world settings, activate `Terror Nocturno RP` under Resource Packs and `Terror Nocturno` under Behavior Packs. No experimental toggles are needed; the manifests require Minecraft Bedrock 1.26.40 or newer.

## Use

1. Play in survival mode in the Overworld on Normal or Hard difficulty. At night (ticks 13000-23000 of the day cycle), El Vigilante spawns naturally on the surface where the light level is 7 or lower.
2. Meet it your way: find it in the wild, use the El Vigilante Spawn Egg from the creative inventory, or run `/summon terror:watcher`.
3. When it spots you (within 48 blocks with line of sight), a scream plays to everyone within 24 blocks and it charges in with a 7-damage melee attack.
4. Listen at night: whispers and cave sounds appear on your action bar about every 20 seconds, and a distant scream may play about once per minute.
5. Survive being hit: a night hit from the Watcher triggers the "IT SAW YOU." jump scare with sound and smoke particles.
6. Customize: edit the whisper messages in `TerrorNocturno_BP/scripts/main.js`; tweak health, damage, and speed in `TerrorNocturno_BP/entities/watcher.json` and spawn frequency in `TerrorNocturno_BP/spawn_rules/watcher.json`; add a custom texture at `TerrorNocturno_RP/textures/entity/watcher.png`, already referenced by the included client entity file and texture atlas.

Note: all sounds use vanilla Bedrock sound IDs, so no custom audio files are required. The mob's visual is a placeholder humanoid model; the resource pack is already wired for your own PNG texture.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/3b011997-e7b4-4912-820c-22e409e9c2e4?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=3b011997-e7b4-4912-820c-22e409e9c2e4
