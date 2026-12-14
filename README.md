![Frost Signal notebook plate showing an insulated flap and frost above the cabin sill](docs/visuals/hero.svg)

# Frost Signal UI

[MIT](LICENSE) · [API](docs/API.md) · [Motion study](docs/MOTION.md) · [Release and distribution](docs/DISTRIBUTION.md)

Eight browser-native winter-shelter instruments built around tactile outcomes: a loaded buckle, a cloth flap that moves before the draft arrives, a sprung warmth needle, and a counterweight that rebalances two vents. All artwork is original SVG. Buttons, ranges, checkboxes and the select remain real browser controls.

![Shelter flap sequence: buckle preload, clearance and powder, then settled opening](docs/visuals/motion.svg)

## Instrument collection

These are standalone browser entries you can serve from a checkout. The commands are distinct package names, not claims of publication; use the offline recipe until the exact registry version is visible.

| Standalone entry | Element | What it does | Install after publication |
| --- | --- | --- | --- |
| [Shelter Flap](flap/index.html) | `frost-flap` | Hold to load the buckle; release to lift the insulated flap. | `npm install @brajesh31-dev/frost-signal-ui-flap` |
| [Warmth Dial](dial/index.html) | `frost-dial` | Choose a heat target; the analog needle catches and settles against the scale. | `npm install @brajesh31-dev/frost-signal-ui-dial` |
| [Trail Marker](marker/index.html) | `frost-marker` | Select the demonstration trail marker, from rope to ladder to bridge. | `npm install @brajesh31-dev/frost-signal-ui-marker` |
| [Snow Gauge Band](band/index.html) | `frost-band` | Set the lower and upper snow-band marks without crossing them. | `npm install @brajesh31-dev/frost-signal-ui-band` |
| [Supply Tally](tally/index.html) | `frost-tally` | Use a lever to count four ration slots, then restore the demonstration tray. | `npm install @brajesh31-dev/frost-signal-ui-tally` |
| [Check-in Clock](clock/index.html) | `frost-clock` | Run a short visual check-in, pause it, or return it to the start. | `npm install @brajesh31-dev/frost-signal-ui-clock` |
| [Shutter Windows](window/index.html) | `frost-window` | Open any combination of three textile-backed signal windows. | `npm install @brajesh31-dev/frost-signal-ui-window` |
| [Vent Balance](trim/index.html) | `frost-trim` | Split the illustrated intake between two vents and let the counterweight swing. | `npm install @brajesh31-dev/frost-signal-ui-trim` |

## Try it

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

Frost Signal illustrates UI mechanisms. It isn't a real heat gauge, rescue coordination tool, or wayfinding system. Do not rely on it for evacuation, navigation, weather assessment, or real equipment control.

Original work by Brajesh Kumar under the [MIT License](LICENSE).
