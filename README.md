# SFrame Clips

This release targets [SFrame Clip API 1](https://github.com/2noScript/sframe-sdk/releases/tag/v0.1.0-dev.0). Use a matching SFrame build. Each clip uses a complete HTML document, style.css and an animation.js module with a default SFrame.defineClip export. Run `sframe validate-clip <directory> --json` before testing the rendered result.

Source of the SFrame clip pack. The manifest lists each preset and its entry file. Every preset contains `index.html`, `style.css`, and `animation.js`. A Text preset marks one editable element with `data-clip-text-field="content"`. SFrame fills it and applies the shared Text parameters. The stylesheet and animation module own the preset layout, decoration, and motion. Optional `text.defaults.json` supplies partial formatting defaults.

| Kind | Presets |
| --- | --- |
| Text | Default Text |
| Sticker | Orbit Star, Signal Heart, Loop Arrow |
| Filter | Monochrome, Sepia, Warm, Cool, Vivid, Fade |
| Effect | RGB Pulse, Bloom Pulse |
| Transition | Crossfade |

Filter and Effect presets each declare one Library preview image in `preview_images`. Crossfade declares the two scenes in from/to order. Authors can reuse a file across several presets or omit the field for an icon-only card. The files are stored next to the presets under `clips/`. The supplied preview set contains ten original WebP images generated for this pack.

Version 2.0.0 requires Clip API 1. To publish a new version, update `version` in `plugin.json` and push the commit to `main`. GitHub Actions creates the matching tag and attaches one `sframe.clips-<version>.zip` to the release.
