# Changelog

Versioning scheme:
- `const VERSION` in `starbreak.html` (top of the script) is the source of truth;
  it is shown bottom-right on the title screen.
- Every release gets an annotated git tag `v<X.Y>` pushed to GitHub.
- **minor** bump: anything a player can see (juice, enemies, waves, fixes).
- **major** bump: structural change (spatial hashing, fixed timestep, wave-select UI, ...).

## v1.6
- Rock terrain replaced with corridor hull plating, R-Type style: solid
  metal strips along the top and bottom of the viewport with ribs,
  rivets, greeble vents and hazard stripes. Tiled 128px panels; bottom
  segments draw flipped so the hazard edge always faces the corridor.
- Corridor-edge trim with a pulsing glow line (cyan/amber/lime per
  variant) and running lights; hit flash is now a white plate overlay.
- Collision swapped from ellipses to rectangles; gameplay contract
  unchanged: blocks tap shots, carves with charged lances, crumbles,
  and kills on contact.

## v1.5
- R-Type-style chunkiness: player ship drawn 1.25x, enemy sprites 1.2x,
  boss 1.15x, with hit radii bumped to match (player hitbox stays
  forgiving at 12). Player bolts fatter (r 4.5), charged lance ~25% up.
- Solid rock terrain: boulder bands scroll in every ~6-8s with one
  flyable gap. Tap shots chip and stop on them; charged lances carve
  through; boulders crumble; flying into one costs a ship (terrain
  stays, R-Type rules). Pre-rendered lumpy sprites, far brighter than
  the dim parallax rocks so they read as solid.

## v1.4
- Attract-mode drone chains were stacked in a wobbling column: all six
  spawned at the same time, so spacing was zero. Spacing now comes from a
  negative-t stagger (v*0.3 apart), exactly like the real wave's
  staggered spawns; tail ships wait off the right edge until their entry.

## v1.3
- Attract mode: the title screen is never static. Every ~3-5s a random
  fly-past crosses behind the text — sine-weaving drone chain, dart vee,
  or two divers sweeping in from the corners. Real sprites, no firing,
  no collisions; cleared when the run starts.

## v1.2
- Arcade credits: 4 per run, shown in the HUD and on the continue screen.
- Wipe-out with credits left opens a CONTINUE screen: big 9-to-1
  countdown (blinking, beeps, red under 3). Enter/tap spends one credit
  and replays the current wave from the top with score kept.
- Countdown expiry or empty credit tank ends the run for real.

## v1.1
- Muzzle flash + recoil kick on tap shots and charged plasma lance
  (amber flash on the rear guns when the R capsule is active).
- Staged death animation: ~1s of chain explosions at the wreck before
  GET READY respawn or the game-over screen; world keeps flying while dead.
- `VERSION` constant, displayed on the title screen.

## v1.0
- Initial commit.