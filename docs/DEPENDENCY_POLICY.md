# Dependency and workflow policy

The eight leaves do not need a runtime dependency. Chromium and Node are verification tools only. Keep browser installation in the test environment, not the runtime package. If adding a dependency, justify it, inspect licensing and supply-chain surface, and verify all leaf imports.

Review Dependabot updates and native findings independently. The hosted CodeQL analysis, redacted Git history secret scan and signed-signature malware scan have separate scope. Check exact Pages and browser evidence as well; don't dismiss alerts merely because jobs passed. Pin workflow actions, preserve existing releases/credentials, and report unverified steps. See [Security](../SECURITY.md) and [Release](../RELEASE.md).
