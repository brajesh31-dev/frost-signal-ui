# Architecture

Each top-level instrument contains a standalone module, an HTML demo, a package manifest, an MIT license, and an integration note. Each module bundles its own shadow style and original SVG. No canonical `src/`, shared runtime module, fonts, or external media is required. The umbrella imports all eight; an independently packed module registers only its own tag.

The gallery and source build use relative paths so a repository Pages prefix works. A static build emits `version.json` with the package version and exact supplied `GITHUB_SHA`. Preview builds without a hosted SHA leave it `null`. The release job compares the live marker to exact main on GitHub before registry or release writes.


## Interaction boundary

```mermaid
flowchart LR
  N[Native input] --> L[Normalized local value]
  P[Programmatic hydration] --> L
  L --> V[Label and native value]
  L --> A[Art and bounded motion]
  N --> E[Effective value-change event]
  E --> H[Host readout]
```

The public value is meaningful before the artwork settles. On a canceled gesture no user update should leave the closed flap. The host readout in the [cabin panel](../examples/cabin-panel/index.html) uses two independent imports and never controls a physical system. Docs and images on Pages are staged intentionally; runtime packages remain separate. See [Integration](INTEGRATION.md) and [Verification](VERIFICATION.md).
