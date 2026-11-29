# Plan: Cleanup — Remove Obsolete/Stale Context from AGENTS.md and Plan

## Goal
Eliminate contradictions and implicit assumptions in `AGENTS.md` and the prior plan that could cause implementation errors.

## Findings (verified against code)

1. **Contradiction — dark-theme "before" value**: Docs claim `textoSobreAcao` was `#2E4045` in both themes, but `git diff` shows dark theme original was `#2A2113` (light was `#2E4045`). Affects: AGENTS.md "Mudanças Recentes" §1 and plan "Decisões"/handover.
2. **Unverified claim**: `#1A1A1A` on dark `#E8B04B` amber is asserted to pass AA (4.87:1) but only light-theme math is documented; dark contrast not actually measured.
3. **Stale path references**: AGENTS.md tree lists `components/(ui/, especies/, jardins/, mapa/, etc.)`; `jardins/` and `mapa/` existence not confirmed (DESIGN.md flags stale). Keep only verified dirs or mark as "planned".
4. **No trailing newline**: `variaveis.css` ends without newline (cosmetic, lint risk).
5. **Obsolete "Mudanças Recentes" section**: Duplicates facts now encoded in tokens/CSS; risks drift. Either remove or convert to a one-line changelog pointer.

## Proposed Edits (implementation agent applies)

- AGENTS.md: fix dark-theme before-value to `#2A2113`; either remove "Mudanças Recentes" or correct values; trim unverified directory list.
- AGENTS.md: add note that dark-theme contrast for `#1A1A1A` on `#E8B04B` must be verified (or measure it).
- variaveis.css: add trailing newline.
- Prior plan: correct "ambos temas" claim; mark dark contrast as needing verification.

## Validation
- `npm run build` passes (already verified).
- Re-check AGENTS.md statements against `git diff` and filesystem.

## Out of Scope
- Rewriting DESIGN.md stale references (handled by impeccable doctor).
- Adding tests (none configured).
