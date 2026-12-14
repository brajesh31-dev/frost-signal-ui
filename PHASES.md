# Release phases

1. Verify independent controls, original artwork, standalone demos, package isolation, and license.
2. Verify hosted push CI and Pages for exact main; verify the live version and commit marker.
3. Inspect the Dependabot alerts panel, resolve applicable security concerns and issues/PRs, then dispatch the release with the exact SHA. Do not attest a review that did not happen.
4. Confirm no existing tag. Authenticate package writes; verify each package’s exact integrity and install it in its own directory. Recheck main and queues before creating an immutable GitHub release.
5. Verify tag target and download/checksum every asset. Report public npm separately; never overwrite tags or published versions.
