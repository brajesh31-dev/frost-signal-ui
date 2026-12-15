# Install a Frost Signal component

Serve a leaf module over a local or deployed HTTP site. To use Warmth Dial without a bundler:

```html
<script type="module" src="./dial/dial.js"></script>
<frost-dial></frost-dial>
```

Only the dial's tag registers. The umbrella registers eight; its dial subpath is another isolated import. Load definitions client-side and wait for the tag definition before setting properties. The [integration guide](INTEGRATION.md) shows a host observer and silent hydration.

## Pinned archives and GitHub Packages

Use [v1.0.0](https://github.com/brajesh31-dev/frost-signal-ui/releases/tag/v1.0.0) for browser ZIP or a leaf tarball and check the corresponding SHA256SUMS line. GitHub Pages is the current deployment, not a stable install URL. For GitHub Packages map `@brajesh31-dev:registry=https://npm.pkg.github.com`, authenticate using approved read credentials, then install `@brajesh31-dev/frost-signal-ui@1.0.0` or a specific leaf such as `@brajesh31-dev/frost-signal-ui-dial@1.0.0`. Keep registry tokens out of source and screenshots. Use [Distribution](DISTRIBUTION.md) to confirm transport evidence. Public npm is separate.
