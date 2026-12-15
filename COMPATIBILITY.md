# Compatibility

Serve browser modules over HTTP in an environment with native custom elements, Shadow DOM, SVG, modern CSS and native form controls. In SSR, import on the client and let the custom element finish registering before applying settings.

| Surface | Evidence |
| --- | --- |
| Desktop Chromium | Real native keyboard, flap hold/release/cancel, spring pose, clock pause/resume |
| 390px Chromium emulation | Touch and reduced-motion, standalone route layout and accessible native state |
| Package consumers | Umbrella and eight leaf imports verified in offline tests |
| Other browsers or assistive technology | Test actual supported device/browser/screen reader and forced colors; no universal certification |

Use [Accessibility](ACCESSIBILITY.md) and [Verification](docs/VERIFICATION.md) before claiming compatibility for an integration.
