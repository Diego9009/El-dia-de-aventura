# Where your pictures go

Copy a file into a folder, then write its path in `config.js`. Until you do, the
site shows its own illustrations, so nothing ever looks broken.

| Folder | Suggested file name | Where to write the path in `config.js` | Good size |
|---|---|---|---|
| `snoopy/` | `hero.png` | `home.image` | 800 x 900, transparent |
| `snoopy/` | `celebrate.png` | `celebrationImage` | 800 x 900, transparent |
| `backgrounds/` | `chapter-1.jpg` to `chapter-4.jpg` | `image` of each chapter | 1200 x 675 |
| `gifts/` | `gift-1.jpg` to `gift-4.jpg` | `gift.photo` of each chapter | 1200 x 900 |
| `photos/` | `us.jpg` | `ending.photo` | 1000 x 1000 |
| `photos/` | `memory-1.jpg`, `memory-2.jpg`... | `pairs` in the matching game, `recap.photo`, `ending.photos` | 1000 x 750 |
| `audio/` | `song.mp3` | `audio.music` (one per screen) or `audio.clips` | under 5 MB |

- Use lowercase names without spaces or accents. GitHub treats `Us.JPG` and `us.jpg` as different files.
- iPhone photos may be `.heic`. Export them as `.jpg` first.
- Keep each picture under about 500 KB so it loads quickly on mobile data.
- `fonts/` holds the two typefaces (Gochi Hand and Karla, SIL Open Font License). Leave it as it is.
