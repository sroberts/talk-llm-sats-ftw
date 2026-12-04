# Agents as Analysts: Claude Slides deck

A snapshot of the Claude Slides version of this talk, given at the Apart Research Hackathon on December 4, 2026.

- Live deck: https://claude.ai/artifact/UWBEeDDcDNkZV44L1WfaPN (private)
- Captured from artifact version `1796420156-3731` on 2026-12-04
- Design system: Ent Presentation Design System

The live artifact is the source of truth; this folder is a copy for version history. It is not wired into the Slidev build (`slides.md`), which still has the 2025 content.

## Layout

| Path | What it is |
|---|---|
| `deck.json` | Slide order (`order`), sections, fonts and design-system reference |
| `deck.css` | Shared styles for every slide |
| `slides/<id>.html` | One slide each. Speaker notes are in the `<aside>` |
| `assets/<id>.png` | Images. Slides reference them as `/_blob/<id>`; the file name is the same id |

`slides/` holds 39 files, but only the 31 listed in `deck.json` `order` are in the talk. The other 8 (the five `*-build` slides, `sb-shot`, `ach-shot` and `ach-pipeline`) were cut and kept for reference.

The fonts (Inter, Newsreader, IBM Plex Mono) live in the artifact under `project/ds/ent-presentation/fonts/` and aren't copied here.
