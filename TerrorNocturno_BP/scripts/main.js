import { world, system } from "@minecraft/server";

const SCARY_MESSAGES = [
  "You feel like something is watching you...",
  "A cold shiver runs down your spine.",
  "You hear whispers in the dark...",
  "Something moved in the shadows.",
  "The night feels heavier than usual.",
];

const BOSSES = ["bossbar", "dummy"];

let tickCount = 0;

function randomOf(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function isNightTime(timeOfDay) {
  // Night roughly between 13000 and 23000 ticks of the day cycle.
  return timeOfDay >= 13000 && timeOfDay <= 23000;
}

system.runInterval(() => {
  tickCount += 1;

  const dimension = world.getDimension("overworld");
  const time = dimension.getTimeOfDay();

  if (!isNightTime(time)) return;

  // Every 20 seconds (400 ticks), maybe whisper to nearby players.
  if (tickCount % 400 === 0) {
    for (const player of world.getAllPlayers()) {
      if (Math.random() < 0.35) {
        player.onScreenDisplay.setActionBar(randomOf(SCARY_MESSAGES));
        player.playSound("ambient.cave");
      }
    }
  }

  // Every 60 seconds (1200 ticks), a random nearby player may hear a distant scream.
  if (tickCount % 1200 === 0) {
    for (const player of world.getAllPlayers()) {
      if (Math.random() < 0.2) {
        player.playSound("mob.warden.sonic_boom");
      }
    }
  }
}, 20);

// Jump scare: when a player is hurt at night by the Watcher, extra effects.
world.afterEvents.entityHurt.subscribe((event) => {
  const hurtEntity = event.hurtEntity;
  const damageSource = event.damageSource?.damagingEntity;

  if (!hurtEntity || hurtEntity.typeId !== "minecraft:player") return;
  if (!damageSource || damageSource.typeId !== "terror:watcher") return;

  const time = hurtEntity.dimension.getTimeOfDay();
  if (!isNightTime(time)) return;

  system.run(() => {
    hurtEntity.onScreenDisplay.setActionBar("IT SAW YOU.");
    hurtEntity.playSound("mob.warden.attack");
    hurtEntity.dimension.spawnParticle("minecraft:smoke_particle", {
      x: hurtEntity.location.x,
      y: hurtEntity.location.y + 1,
      z: hurtEntity.location.z,
    });
  });
});
