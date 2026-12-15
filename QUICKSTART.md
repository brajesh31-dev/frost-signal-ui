# Quickstart: a fictional winter studio

Open the [gallery](https://brajesh31-dev.github.io/frost-signal-ui/) or build locally with `npm run build:pages`, then serve `site` over HTTP. Nothing connects to actual weather, equipment, navigation or rescue.

| Try | What to verify |
| --- | --- |
| Hold then release the Shelter Flap button | Buckle loading is only visual; the meaningful value changes on release |
| Move Warmth Dial with arrow keys or End | The target updates immediately while the needle can overshoot and settle |
| Choose a Trail Marker | The native selected label agrees with the visual card |
| Adjust both Snow Gauge Band endpoints | The lower/upper range never crosses |
| Advance Supply Tally past repeated steps | Counts stay between zero and four |
| Start and pause the Check-in Clock | Numeric progress freezes and continues only when resumed |
| Toggle the middle or right window | The bitmask reflects each independent checkbox |
| Move Vent Balance to the edge | The two shares remain complementary |

Repeat with reduced motion and compare final values. The [cabin panel](examples/cabin-panel/index.html) shows a host pairing two instruments, with no storage or communication. See [API](docs/API.md) and [Integration](docs/INTEGRATION.md).
