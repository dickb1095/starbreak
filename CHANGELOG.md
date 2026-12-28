# Changelog

Versioning scheme:
- `const VERSION` in `starbreak.html` (top of the script) is the source of truth;
  it is shown bottom-right on the title screen.
- Every release gets an annotated git tag `v<X.Y>` pushed to GitHub.
- **minor** bump: anything a player can see (juice, enemies, waves, fixes).
- **major** bump: structural change (spatial hashing, fixed timestep, wave-select UI, ...).

## v1.1
- Muzzle flash + recoil kick on tap shots and charged plasma lance
  (amber flash on the rear guns when the R capsule is active).
- Staged death animation: ~1s of chain explosions at the wreck before
  GET READY respawn or the game-over screen; world keeps flying while dead.
- `VERSION` constant, displayed on the title screen.

## v1.0
- Initial commit.