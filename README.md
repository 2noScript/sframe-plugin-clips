# SFrame Clips

Source of the built-in clip pack for SFrame. Every preset provides its own HTML template, stylesheet, and animation module. The manifest lists all presets and their entry files.

| Kind | Presets |
| --- | --- |
| Text | Default Text |
| Sticker | Orbit Star, Signal Heart, Loop Arrow |
| Filter | Monochrome, Sepia, Warm, Cool, Vivid, Fade |
| Effect | RGB Pulse, Bloom Pulse |
| Transition | Crossfade |

The SFrame workspace embeds these files for its built-in catalog. To publish a new version, update `version` in `plugin.json` and push the commit to `main`. GitHub Actions creates the matching tag and attaches one `sframe.clips-<version>.zip` to the release.
