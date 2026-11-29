# GeoGebra graphing calculator block (block_ggbcalculator)

Minimal Moodle block that embeds the GeoGebra graphing calculator with the
Bavarian exam feature set (`featureSet: "bayern_gr"`, display name "Bayern Grafikrechner").

Only the restrictions of the feature set are applied; the locked GeoGebra exam
mode is not started.

The block can be added to course pages, activity pages (including quizzes, so the
calculator can be used while attempting a quiz outside of the secure layout), the
Dashboard and the front page. Only one instance per page is allowed.

## Configuration

Site administration > Plugins > Blocks > GeoGebra graphing calculator:

- **URL of deployggb.js** (`block_ggbcalculator/deployggb`), default
  `https://www.geogebra.org/apps/deployggb.js`. Only HTTPS URLs are accepted.
- **Width of the block drawer (px)** (`block_ggbcalculator/drawerwidth`), default `500`.
  On pages where the block is placed in the block drawer, the drawer gets this width
  (limited to the viewport width); `0` keeps the width of the theme. The calculator resizes
  with the block. The width is applied by JavaScript; until then the drawer uses 500px.

  The override is done in `styles.css` and replaces the places where theme_boost uses
  `$drawer-right-width` (315px). Check these selectors when theme_boost changes its drawer layout.

## Privacy

The plugin stores no data. The calculator is loaded from the configured URL
(by default geogebra.org), so the browser of the user connects to that server and
transmits the IP address and the language of the user. This is declared as external
location in the privacy provider.

## Development

The frontend is a React component in `js/esm/src/`. Build it on the host from
the Moodle root or the plugin directory:

```bash
npx grunt react
```

## Requirements

Moodle 5.2 and 5.3.

## Continuous integration

`.github/workflows/ci.yml` uses the shared workflow of `bycs-lp/moodle-ci-workflows`
(phplint, phpcs, validate, savepoints, mustache, grunt, PHPUnit, Behat) for the
branches of `$plugin->supported` (`MOODLE_502_STABLE`, `MOODLE_503_STABLE`).

## License

2026, ISB Bayern

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU General Public License as published by the Free Software
Foundation, either version 3 of the License, or (at your option) any later
version.
