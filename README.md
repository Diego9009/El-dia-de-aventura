# Snoopy's Little Gift Adventure

A four-chapter surprise adventure that runs on GitHub Pages. Plain HTML, CSS and
JavaScript: nothing to install, no build step, no server.

## Files

| File | What it is |
|---|---|
| `config.js` | **All names, texts, questions, gifts, QR links and the letter. Edit this one.** |
| `assets/` | Your pictures and song. See `assets/README.md`. |
| `index.html`, `styles.css`, `script.js` | Page, design, and the app (progress, screens, admin) |
| `js/challenges.js` | The ten challenge types |
| `js/art.js`, `js/effects.js`, `js/qr.js` | Illustrations, sound and confetti, QR codes |
| `vendor/qrcode.js` | [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) 2.0.4, MIT. Stored here, so it can't disappear. |

The pictures and songs in `assets/snoopy` and `assets/audio` were supplied by the owner of the site.
If one is missing, an original drawing (Canelo the puppy, Pipa the ladybug) takes its place.

## 1. See it on your computer

Double-click `index.html`. Everything works except that QR codes can't be
scanned by another phone until the site is online.

For a closer match to the real site, open a terminal in this folder and run
`python -m http.server 8000`, then visit <http://localhost:8000>.

If your computer has "reduce motion" or "animation effects off" enabled, the
confetti and transitions stay off. Check them on a phone.

## 2. Personalize it

Open `config.js` in any text editor. Its sections are numbered:

1. **People**: her nickname and your name. `{her}` and `{him}` use them anywhere.
2. **Home page**: title, opening message, button.
3. **Celebration artwork**
4. **Dashboard** texts
5. **Chapters**: titles, teasers, challenges, gifts, clues, QR links, recap
6. **Ending**: final message, letter, photos
7. **Hidden messages** that QR codes can open
8. **Sound**: the song of each screen and the short clips

Then open the admin panel. Its checklist names what is still temporary, any
picture it can't find, and any question whose answer doesn't match an option.

If the page stays on "Preparando la aventura…" after an edit, there is a typo
in `config.js`, usually a missing comma or quote. Press F12 and open Console to
see the line number.

### Keep her from rushing ahead

Without this she could play all four chapters over breakfast. Give a chapter a
`startCode` and tell her the word when the moment comes:

```js
startCode: "palomitas",
```

You can also print a QR that includes it: `#/chapter/2/palomitas`. The chapter
before it still has to be finished.

### Challenge types

Copy any block into the `challenges: [ ]` list of any chapter. Separate blocks with commas.

```js
{ type: "quiz", title: "...", instructions: "...", questions: [
  { question: "...", options: ["A", "B", "C"], answer: "B",   // same text as the option
    success: "...", hint: "...", image: "assets/photos/x.jpg", clues: ["🎬", "🍿"] },
  { question: "...", options: ["A", "B"], answer: "any" }      // every answer is right
] }

{ type: "flashlight", title: "...", instructions: "...", success: "...",
  items: [{ icon: "key", name: "Llave" }],                     // up to 8 objects
  image: "assets/...jpg" }                                     // optional background

{ type: "thisOrThat", title: "...", instructions: "...", countdown: 3,
  sound: "gato",                                               // optional clip
  rounds: [{ question: "...", options: ["{her}", "{him}"], reaction: "...",
    onlyAnswer: "{her}", wrongSound: "pedo" }] }               // optional: the other one can't win

{ type: "match", title: "...", instructions: "...", success: "...",
  pairs: [{ image: "assets/photos/memory-1.jpg", art: "heart", text: "..." }] }

{ type: "together", title: "...", instructions: "...", icon: "camera",
  timer: 15, doneButton: "¡Listo!" }                           // timer: 0 for no timer

{ type: "code", title: "...", instructions: "...", answer: "TULIPANES",
  hints: ["..."], success: "...", showLetters: false }         // answer can be ["ONE", "TWO"]

{ type: "arcade", title: "...", instructions: "...", goal: 12, lives: 3, success: "..." }

{ type: "versus", title: "...", instructions: "...", game: "Mario Kart",
  players: ["{her}", "{him}"], winsNeeded: 2, prediction: "...", image: "",
  winMessages: ["if she wins", "if you win"] }

{ type: "recap", title: "...", instructions: "...", button: "..." }

{ type: "constellation", title: "...", instructions: "...", success: "..." }
```

Chapters and challenges accept `music: "assets/audio/..."`, and a quiz accepts
`sounds: { good: "yayy", bad: "pedo" }` with the clip names of section 8.

If you change the final password, change the `letter` of each chapter to match.

### Side quest

`sideQuest` in `config.js` is an optional mission with the same fields as a chapter. It appears
after chapter `after` and closes when chapter `before` begins. `sideQuest: null` removes it.

### QR codes

In chapter 2, set `gift.qr.url` to any `https://` address. As delivered it opens
the hidden message called `boleto` in section 7. She is on her own phone and
can't scan her own screen, so there is always a button that opens the same link.

To make codes to print and hide, use **Make a QR code** in the admin panel,
**on the published site**: a code made on your computer points to your computer.

### Opening time

`opening.at` in `config.js` keeps the whole site behind a countdown until that
moment. It uses the clock of each phone. To look inside earlier, add `#/admin` to the address and tap
**Open early on this device**. `at: ""` removes the countdown.

## 3. The admin panel

Open it either way:

- Tap the small paw at the bottom of any page **five times quickly**.
- Add `#/admin` to the end of the address.

You can unlock a chapter, skip the current challenge, mark a chapter as completed
or not, preview a gift, create QR codes, and reset everything. It only affects
the phone or browser you are using.

**Before the event:** open the site on her phone, or have her open it herself for
the first time that day. If you tested on her phone, open the admin panel there and tap
**Reset the entire adventure** twice. Progress on your phone never reaches hers.

**If something gets stuck:** five taps on the paw, then *Skip current challenge*.

## 4. Put it online with GitHub Pages

1. Sign in at <https://github.com> and choose **New repository**.
2. Pick a name that gives nothing away, such as `un-dia-especial`. Choose
   **Public**, which free accounts need for Pages. Create it.
3. On the empty repository page choose **uploading an existing file**. Drag in
   everything *inside* this folder, so that `index.html` is at the top level.
   Choose **Commit changes**.
4. Go to **Settings > Pages**. Under *Build and deployment* pick
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
5. After a minute or two the address appears there:
   `https://YOUR-USER.github.io/un-dia-especial/`

With Git instead of steps 3:

```bash
git init -b main
git add .
git commit -m "Our adventure"
git remote add origin https://github.com/YOUR-USER/un-dia-especial.git
git push -u origin main
```

**Privacy:** a public repository and its site can be seen by anyone who finds
them, including your photos, your letter and the gift names in `config.js`.
Search engines are asked not to list the site, but that isn't a lock. Leave out
anything you wouldn't want seen, and delete the repository afterwards if you like.

## 5. Test before sharing

- [ ] The admin checklist is empty, or you are happy with what is left.
- [ ] You played all four chapters on a phone, using mobile data.
- [ ] You closed the browser halfway and it continued in the same place.
- [ ] You scanned the QR codes with a second phone.
- [ ] The speaker button works. iPhones on silent may stay quiet.
- [ ] You reset the adventure on every phone you tested with.
- [ ] She will open the link in Safari or Chrome, not inside Instagram or
      WhatsApp, whose built-in browsers may keep separate progress. Avoid
      private mode, which forgets it.

## 6. Change something later

On GitHub open `config.js`, choose the pencil, edit, and **Commit changes**. For
pictures open the folder in `assets` and choose **Add file > Upload files**. The
site updates in a minute or two. Phones can keep the old version for about ten
minutes, so refresh.

Changing texts keeps her progress. Avoid adding or removing challenges once she
has started. Change `storageKey` in section 9 only if you want everyone to start
from zero.
