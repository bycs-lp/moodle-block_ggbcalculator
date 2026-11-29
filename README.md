# GeoGebra graphing calculator block (block_ggbcalculator)

Minimal Moodle block that embeds the GeoGebra graphing calculator with the
Bavarian exam feature set (`featureSet: "bayern_gr"`, display name "Bayern Grafikrechner").

Only the restrictions of the feature set are applied; the locked GeoGebra exam
mode is not started.

## Configuration

Site administration > Plugins > Blocks > GeoGebra graphing calculator:

- **URL of deployggb.js** (`block_ggbcalculator/deployggb`), default
  `https://www.geogebra.org/apps/deployggb.js`.

## Privacy

The plugin stores no data. The calculator is loaded from the configured URL
(by default geogebra.org), so the browser of the user connects to that server.

## Development

The frontend is a React component in `js/esm/src/`. Build it on the host from
the Moodle root or the plugin directory:

```bash
npx grunt react
```

## Requirements

Moodle 5.2 or later.

## License

2026, ISB Bayern

This program is free software: you can redistribute it and/or modify it under
the terms of the GNU General Public License as published by the Free Software
Foundation, either version 3 of the License, or (at your option) any later
version.
