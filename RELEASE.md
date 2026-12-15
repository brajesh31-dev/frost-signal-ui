# Release and artifact verification

The existing [v1.0.0 release](https://github.com/brajesh31-dev/frost-signal-ui/releases/tag/v1.0.0) contains nine npm tarballs, one browser ZIP, and a checksum manifest. The original workflow separately verified authenticated GitHub Packages installs. Leave those versioned artifacts and the tag intact during a Pages or docs update.

## Future releases, only when approved

1. Resolve genuine issues/PRs, review native Dependabot, CodeQL, Secret Scanning and Malware alerts, and keep only main after preserving unique work.
2. Check exact source Pages and browser, CodeQL, redacted history scan and malware workflows. Verify the deployed source marker, independent offline installs and the current static build.
3. If authorized, dispatch the dedicated workflow with an exact main SHA and genuinely new version. It must never overwrite a tag or reuse a mismatched package.
4. Check hosted downloads using SHA-256 and install exact scoped versions independently. Record actual evidence and note unverified transports. Public npm remains owner-managed.

See [Verification](docs/VERIFICATION.md), [Distribution](docs/DISTRIBUTION.md) and [PHASES](PHASES.md).
