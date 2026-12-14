# Component API

All components present a `value` property/attribute and `disabled` property/attribute. Changing them with JavaScript updates the instrument without replaying a user input event. User changes emit the bubbling, composed `frost-value-change` event with `detail.value`. Numbers are rounded and clamped; nonnumeric input is ignored.

| Element | Contract | Default |
| --- | --- | --- |
| `frost-flap` | 0 closed, 1 lifted. Holding adds decorative buckle tension without changing the value. | 0 |
| `frost-dial` | Integer 0–100 illustrative warmth target. | 36 |
| `frost-marker` | 0 rope, 1 ladder, 2 bridge. | 0 |
| `frost-band` | Defensive copy of `[lower, upper]`, endpoints 0–100. A comma-separated pair can be set in markup. | [28,74] |
| `frost-tally` | Integer 0–4 illustrative ration slots counted. | 0 |
| `frost-clock` | Running integer progress 0–100. 3.2 seconds at full length; pause, resume, reset. Emits on completion or a reset that changes value. Setting the value pauses first. | 0 |
| `frost-window` | Bitmask: left=1, middle=2, right=4. | 1 |
| `frost-trim` | Integer left intake share 0–100, right share complementary. | 50 |

All artwork is decorative. Native controls expose accessible names and states, and the clock offers native progress. [Accessibility](../ACCESSIBILITY.md).
