# Updating the upstream version

Upstream is [JorgeBTCX21/orange-dots](https://github.com/JorgeBTCX21/orange-dots), published as `ghcr.io/jorgebtcx21/orange-dots:<version>` for amd64 and arm64.

1. Find the latest release on the repository's Releases page.
2. Get the digest of the multi-arch index: `docker buildx imagetools inspect ghcr.io/jorgebtcx21/orange-dots:<version>`. Confirm it lists `linux/amd64` and `linux/arm64`.
3. Set `dockerTag` in `startos/manifest/index.ts` to `<image>:<version>@<digest>`.
4. Set `version` in `startos/versions/current.ts` to `<version>:0` and write the release notes.
5. Check that the environment variables in `startos/main.ts` still match the list at the top of upstream's `server.py`.
