# starbreak — agent notes

Side-scrolling shooter, deliberately **single file**: `starbreak.html`
(inline `<script>`, no build step, no external assets). Serve or open it
in a browser; node is only used for syntax checks / headless smoke tests.

## Versioning rules (follow on every release commit)

1. Source of truth: `const VERSION = 'X.Y'` near the top of the script in
   `starbreak.html` (it renders bottom-right on the title screen). Bump it
   whenever the commit is a release.
2. Add an entry to `CHANGELOG.md` under a `## vX.Y` heading.
3. Tag and push: `git tag -a vX.Y -m "summary"`, then
   `git push origin main && git push origin vX.Y`.
4. Bump rules: **minor** = player-visible (juice, enemies, waves, fixes);
   **major** = structural (collision hashing, fixed timestep, UI modes...).

Released so far: v1.0 initial · v1.1 muzzle flash/recoil + death animation ·
v1.2 arcade credits + continue countdown · v1.3 title attract mode ·
v1.4 spaced attract chains · v1.5 chunky sprites + rock terrain.

- Terrain note: `boulders` (solid, on its own timer, not wave-scheduled)
  vs `rocks` (dim decorative parallax in the background) — easy to confuse.

## Notes for changes

- Waves are fixed choreography tables (`WAVES`, `buildWave`) — each entry
  is a formation: snake / vee / swoop / gunners / loop / pincer / wall / boss.
- Enemies are pre-rendered sprites (`SPR` via `makeSprite`) with a white
  `flash` copy for hit flashes; glow halos come from `GLOW`.
- Audio is a tiny synth (`tone` / `boom`), no files. Muted with M.
- Quick check without a browser: extract the `<script>` and
  `node --check`, optionally drive `update`/`draw` with stubbed
  canvas/requestAnimationFrame (a smoke harness doing exactly this
  verified v1.1).