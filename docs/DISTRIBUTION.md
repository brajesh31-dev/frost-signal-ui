# Distribution

| Channel | What proves it |
| --- | --- |
| Static source | Local exact build and all nine browser routes. |
| GitHub Pages | Successful exact-main hosted checks plus live `version.json`. |
| GitHub Packages | Nine exact package versions with matching integrity, each authenticated and installed independently. |
| GitHub Release | New tag at the intended commit, nine archives, browser ZIP, and re-downloaded verified checksums. |
| Public npm | Separate registry authorization and exact npmjs.com lookups. |

The original v1.0.0 release and nine authenticated GitHub Packages installs were verified by the tagged workflow. Maintenance main can differ from that immutable published version. To consume a real standalone package offline:

```sh
out="$(mktemp -d)"
npm pack ./flap --pack-destination "$out"
mkdir "$out/consumer"
cd "$out/consumer"
npm init -y
npm install --offline --ignore-scripts "$out"/brajesh31-dev-frost-signal-ui-flap-*.tgz
```

Then import the scoped package from a browser bundle. If using the pinned GitHub Packages distribution, map the scope to the GitHub registry and provide package-read credentials through private config. Do not paste or commit tokens. Public npm is independent of that scope mapping. See [release phases](../PHASES.md).


For a direct download select the [tagged browser ZIP or tarball](https://github.com/brajesh31-dev/frost-signal-ui/releases/tag/v1.0.0) and compare SHA256SUMS. Do not overwrite the original archive because new Pages docs exist. See [Installation](INSTALLATION.md) and [Release](../RELEASE.md).
