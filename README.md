# Festival Themes

Festival decorations for a Frappe site. Only the **Administrator** user can switch a theme on, and it then shows for everyone on the desk, the website, portals and the login page.

It also ships **professional colour themes** for the whole system (see [Colour themes](#colour-themes)).

For step-by-step instructions for administrators and everyday users, see the **[User Guide](USER_GUIDE.md)**.

Every theme keeps its top garland within the top 14px of the screen, so page headers and buttons stay readable.

### Christmas

- Snow crystals and soft flakes fall across the screen.
- A thin pine garland along the top has blinking bulbs, and a snow drift runs along the bottom.
- **Snowman:** click him and he waves, tips his hat and says "Merry Christmas!"
- **Tree:** click it to change the colour of the lights.
- **Santa with his sack:** click him and he says "Ho ho ho! Merry Christmas!" out loud (the browser's speech in a deep voice, or a synthesised laugh when no English voice is installed), and gifts burst out across the screen.
- **Gifts:** click one and a toy pops out (teddy bear, candy cane, gingerbread man, toy car, ornament or bell). Santa then flies around the screen on his reindeer sleigh, with sleigh bells.
- **Carol singers:** click them to hear a public-domain carol (Jingle Bells, We Wish You a Merry Christmas, Silent Night, Deck the Halls). Click again to stop.

### Halloween

- Autumn leaves drift down and glowing embers float up. A string of tiny jack-o'-lantern lights and bats runs along the top, and purple fog rolls along the bottom.
- **Pumpkin:** the lid pops, the face blazes and candy bursts out. Open a candy for a treat or a trick (ghost, bat, spider, skull, candy bucket or potion), and the witch flies by on her broom with bats behind her.
- **Black cat:** it jumps, its eyes flash and it says "Meow!"
- **Ghost:** it says "Boo!" and swoops around the screen.
- **Haunted house:** the windows flash and a flock of bats pours out.
- **Spider:** it drops down on its thread and climbs back up.

### Aluth Avurudu (Sinhala & Tamil New Year)

- Erabadu flowers and petals fall with golden sparkles. A gok kola string with bells runs along the top, with a liya-pata border along the bottom.
- **Milk pot on the hearth:** the milk boils over with a bubbling sound, and greetings appear in Sinhala, Tamil and English.
- **Rathinna:** the firecracker string pops from the bottom up, with crackling sound, sparks and smoke.
- **Rabana:** plays a raban pada of about 8 seconds (two players, big and small rabana, speeding up to a roll and a final hit), with ripples and music notes.
- **Kavili tray:** traditional sweets burst out (kokis, kevum, kiribath, aluwa, mun kavum, athirasa, banana). Open one to see its name, and the Koha flies across the sky.
- **Koha on the Erabadu branch:** it sings its "ku-oo" call and flies around.
- **Pahana:** the lamp flame glows brighter.

### Vesak

Lotus petals and rising lights. The lotus pond blooms with a temple bell, the pahan lamps light one by one, and the Vesak kuduwa releases floating items. Opening one sends a sky lantern and doves across the screen. No religious figures are drawn.

### Deepavali

Marigold petals and gold dust. Click the rangoli for colours, the diyas for greetings (Tamil, Sinhala, English), the fireworks box for rockets, and the sweet box for sweets. Opening a sweet sends an akash kandil across the screen.

### New Year

Confetti and glitter. The clock chimes midnight with the right year, the champagne cork pops, the party popper fires and rockets burst. Popping a balloon sends a banner plane across the screen.

### Ramazan

Falling stars. The mosque and crescent glow with greetings in English, Arabic and Tamil, the fanous releases lanterns, and the treat plate shares dates, watalappan and more. There are no people or sacred text, and the sounds are gentle chimes.

### Sounds

Most sounds are generated in the browser with the Web Audio API. Two are recordings in `public/Music/`: Santa's "Ho ho ho, Merry Christmas" (`santa-sound.mp3`, by voicebosch on Pixabay) and the Koha's call (`koel-bird-sound.mp3`, cut to a few seconds per click). If a recording cannot play, the generated sound plays instead. Sounds play only when someone clicks. The Administrator can switch them off with **Play Sounds**, and each user can mute them with the speaker button.

Each user can hide the effects with the small snowflake button in the bottom-left corner. The choice is saved in their browser. If the browser is set to reduce motion, the decorations stay but the falling items and flights are turned off.

## Colour themes

Ten professional colour themes recolour the whole system, each with a light and a dark look that follows Frappe's Light / Dark / Automatic setting:

Ocean Blue, Emerald, Royal Purple, Ruby, Amber Gold, Teal Lagoon, Corporate Navy, Midnight Indigo, Sunset Coral, Graphite.

- The Administrator sets the **Default Colour Theme** in Festival Theme Settings.
- When **Let Users Pick Their Own** is on, each user picks a theme from **Colour Theme** in the sidebar user menu. The choice is stored as a user default (`festival_color_theme`).
- `color_themes.py` adds `data-ft-color="<slug>"` to `<html>` and links `public/css/color_themes.css` in `<head>` (an `after_request` hook), so pages show the right colours from the first paint.
- `color_themes.css` maps each palette onto Frappe's design variables (`--primary`, `--surface-sidebar` and others) and the Espresso components (`.es-button` solid variables, tabs, pills, progress, stepper, menu).
- `public/js/color_theme_switcher.js` adds the menu item and the picker dialog.

To add a colour theme:

1. Add a row to `THEMES` in `color_themes.py`.
2. Add its label to the `color_theme` options in `festival_theme_settings.json`.
3. Add a light and a dark palette block to `color_themes.css`.

A test checks that all three stay in sync.

## Install

```bash
cd frappe-bench
bench get-app <your-repo-url>/festival_themes   # or copy the folder into apps/
bench --site <site> install-app festival_themes
bench build --app festival_themes
bench restart
```

## Turn it on

1. Log in as **Administrator**.
2. Open **Festival Theme Settings** (use the awesome bar).
3. Tick **Enabled** and pick an **Active Theme**: Christmas, Halloween, Aluth Avurudu, Vesak, Deepavali, New Year or Ramazan.
4. Optional: set **Show From** and **Show Until**. The theme then switches itself on and off by date.
5. Choose where it shows (**Desk** and/or **Website and Portals**), the **Intensity**, and whether users may hide it.
6. Save. Users see the theme the next time they load a page.

Other users, including System Managers, cannot open or change this setting.

## How it works

An `after_request` hook (`festival_themes/injector.py`) adds three tags before `</body>` of every HTML page:

- the stylesheet
- a small config object
- the loader script

It only does this when the theme is enabled, today is inside the date window, and the page is in a selected area. This reaches pages that do not use Frappe's base template too, such as custom portals. API, asset, file and print responses are never touched. If the hook fails for any reason, the page is served unchanged.

The loader (`public/js/festival_themes.js`) loads `public/js/themes/<theme>.js` and `public/css/themes/<theme>.css`.

## Add another festival

1. Add the name to the **Active Theme** options in `festival_theme_settings.json`.
2. Create `public/js/themes/<slug>.js`. It calls `FestivalThemes.defineTheme("<slug>", { particles, build(scene), idle })`. The shared helpers in `festival_themes.js` handle the garland, falling items, bursts, reveals, speech bubbles and flights.
3. Create `public/css/themes/<slug>.css`.

`<slug>` is the lower-case name, with spaces replaced by `_`.

## Tests

```bash
bench --site <site> set-config allow_tests true
bench --site <site> run-tests --app festival_themes
```

## License

MIT
