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
v1.4 spaced attract chains · v1.5 chunky sprites + rock terrain ·
v1.6 rock terrain -> corridor hull plating · v1.7 (from v1.4 base,
1.5/1.6 bypassed) settings persistence: mute + best-score-per-wave ·
v1.8 graphics overhaul: baked 3D sprites, per-wave backdrops, bloom ·
v1.9 bigger player shots, less enemy fire.

- Terrain note: `hulls` (solid scrolling corridor plating on its own
  timer, rect collision) vs `rocks` (dim decorative parallax) — easy
  to confuse. Hull tiles are pre-rendered 128px canvases, tiled per
  segment; bottom segments draw flipped.

## Notes for changes

- Waves are fixed choreography tables (`WAVES`, `buildWave`) — each entry
  is a formation: snake / vee / swoop / gunners / loop / pincer / wall / boss.
- Ships are meshes in `MODELS`, rendered to sprite frames by `bake` and
  drawn with `blit` / `blitHeading`. `SHEET` holds size, frame count and
  view per kind. Sprite size is visual only; hit radii live in `KIND`.
- Backdrops: `THEMES`, one per entry in `WAVES` (same order).
- Art is baked by generators in `jobs`, a few ms per frame; anything needed
  earlier is finished on the spot. New per-pixel work belongs in a job.
- `rocks` are scenery: keep them dark so they never read as solid.
- Audio is a tiny synth (`tone` / `boom`), no files. Muted with M.
- Quick check without a browser: extract the `<script>` and
  `node --check`, optionally drive `update`/`draw` with stubbed
  canvas/requestAnimationFrame (a smoke harness doing exactly this
  verified v1.1).