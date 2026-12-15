# Frost Signal UI

![Frost Signal notebook plate showing the original insulated flap and a frosted cabin sill](docs/visuals/hero.svg)

[![Live studio](https://img.shields.io/badge/GitHub%20Pages-winter%20studio-456173)](https://brajesh31-dev.github.io/frost-signal-ui/) [![GitHub release](https://img.shields.io/github/v/release/brajesh31-dev/frost-signal-ui)](https://github.com/brajesh31-dev/frost-signal-ui/releases) [![MIT](https://img.shields.io/badge/license-MIT-a9c2be)](LICENSE)

[MIT](LICENSE) · [API](docs/API.md) · [Motion study](docs/MOTION.md) · [Release and distribution](docs/DISTRIBUTION.md)

Eight browser-native winter-shelter instruments built around tactile outcomes: a loaded buckle, a cloth flap that moves before the draft arrives, a sprung warmth needle, and a counterweight that rebalances two vents. All artwork is original SVG. Buttons, ranges, checkboxes and the select remain real browser controls.

![Shelter flap sequence: buckle preload, clearance and powder, then settled opening](docs/visuals/motion.svg)

## Contents

- [❄️ Instrument collection](#instrument-collection)
- [⚡ Try it](#try-it)
- [🧩 Integration](#integration)
- [📚 Documentation hub](#documentation-hub)
- [License and support](#license-and-support)

## Instrument collection

These are standalone browser entries. The tagged v1.0.0 GitHub Release carries the browser ZIP and nine archives, and the original workflow verified nine authenticated GitHub Packages installs. Public npm is a separate channel. Use the [distribution guide](docs/DISTRIBUTION.md) to select the correct install path.

| Standalone entry | Element | What it does | GitHub Packages install |
| --- | --- | --- | --- |
| [Shelter Flap](flap/index.html) | `frost-flap` | Hold to load the buckle; release to lift the insulated flap. | `npm install @brajesh31-dev/frost-signal-ui-flap@1.0.0` |
| [Warmth Dial](dial/index.html) | `frost-dial` | Choose a heat target; the analog needle catches and settles against the scale. | `npm install @brajesh31-dev/frost-signal-ui-dial@1.0.0` |
| [Trail Marker](marker/index.html) | `frost-marker` | Select the demonstration trail marker, from rope to ladder to bridge. | `npm install @brajesh31-dev/frost-signal-ui-marker@1.0.0` |
| [Snow Gauge Band](band/index.html) | `frost-band` | Set the lower and upper snow-band marks without crossing them. | `npm install @brajesh31-dev/frost-signal-ui-band@1.0.0` |
| [Supply Tally](tally/index.html) | `frost-tally` | Use a lever to count four ration slots, then restore the demonstration tray. | `npm install @brajesh31-dev/frost-signal-ui-tally@1.0.0` |
| [Check-in Clock](clock/index.html) | `frost-clock` | Run a short visual check-in, pause it, or return it to the start. | `npm install @brajesh31-dev/frost-signal-ui-clock@1.0.0` |
| [Shutter Windows](window/index.html) | `frost-window` | Open any combination of three textile-backed signal windows. | `npm install @brajesh31-dev/frost-signal-ui-window@1.0.0` |
| [Vent Balance](trim/index.html) | `frost-trim` | Split the illustrated intake between two vents and let the counterweight swing. | `npm install @brajesh31-dev/frost-signal-ui-trim@1.0.0` |

## Try it

Follow the [winter studio quickstart](QUICKSTART.md). To embed two controls together, try the [cabin panel](examples/cabin-panel/index.html), which records local native state without controlling outdoor equipment.

```sh
npm run build:pages
python3 -m http.server 8080 --directory site
```

Visit `http://localhost:8080/` for the gallery or `http://localhost:8080/flap/` for one instrument. Hold Space or a pointer to see the buckle preload; the closed state remains unchanged until release. There are no runtime dependencies or external fonts. The [local tarball recipe](docs/DISTRIBUTION.md) works without a public registry.

## Integration

```html
<frost-flap value="0"></frost-flap>
<output id="shelter">Closed</output>
<script type="module">
  import "./flap/flap.js";
  document.querySelector("frost-flap").addEventListener("frost-value-change", ({detail}) => {
    document.querySelector("#shelter").value = detail.value ? "Lifted" : "Closed";
  });
</script>
```

The example is for a file served from the checkout root. A standalone module registers one element; the umbrella registers all eight. Setting `value` programmatically updates the controls without emitting another user event.

## Documentation hub

| Topic | Guide |
| --- | --- |
| Values and events | [API](docs/API.md) |
| Tension, transitions and settle | [Motion design](docs/MOTION.md) |
| Native keyboard, touch and reduced motion | [Accessibility](ACCESSIBILITY.md) |
| Source boundaries and Pages identity | [Architecture](docs/ARCHITECTURE.md) |
| Offline tarballs and separate distribution channels | [Distribution](docs/DISTRIBUTION.md) |
| Exact verification and immutable release | [Verification](docs/VERIFICATION.md) · [Release phases](PHASES.md) |
| Contribution and issue routing | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) |
| Integration index and original art | [llms.txt](llms.txt) · [Notices](NOTICE.md) |

## License and support

Use the [docs index](docs/README.md), [Support](SUPPORT.md), [Contributing](CONTRIBUTING.md), and [Code of Conduct](CODE_OF_CONDUCT.md). See [Security](SECURITY.md) for private reports and [Privacy](PRIVACY.md) for host boundaries.

Frost Signal illustrates UI mechanisms. It isn't a real heat gauge, rescue coordination tool, or wayfinding system. Do not rely on it for evacuation, navigation, weather assessment, or real equipment control.

Original work by Brajesh Kumar under the [MIT License](LICENSE).
