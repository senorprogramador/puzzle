# Changelog

## 0.26.0 - 2026-12-14

- No changes; version bumped in lockstep.

## 0.25.0 - 2026-12-05

- No changes; version bumped in lockstep.

## 0.24.0 - 2026-12-04

- No changes; version bumped in lockstep.

## 0.23.0 - 2026-12-04

- No changes; version bumped in lockstep.

## 0.22.0 - 2026-11-29

- No changes; version bumped in lockstep.

## 0.21.0 - 2026-11-25

- No changes; version bumped in lockstep.

## 0.20.0 - 2026-11-25

- No changes; version bumped in lockstep.

## 0.19.1 - 2026-11-24

- No changes; version bumped in lockstep.

## 0.19.0 - 2026-11-24

- No changes; version bumped in lockstep.

## 0.18.0 - 2026-11-23

- No changes; version bumped in lockstep.

## 0.17.0 - 2026-11-22

- Added Cloudflare R2 object-storage adapters with single and multipart uploads, size/SHA-256 verification, idempotent completion, abort and delete cleanup, cursor listing, tenant-prefixed keys, and short-lived read/part targets backed by a metadata store.
- Added Worker-compatible S3 presigning for R2 through `CloudflareR2S3UrlSigner`, per-tenant bucket and signer resolvers, an in-memory metadata store for tests and local development, and a bucket provisioner (`CloudflareR2BucketProvisioner`) built on a narrow `getBucket`/`createBucket` interface.
- Added `CloudflareImagesProcessor`, which implements the Puzzle `MediaProcessor` contract on top of the Cloudflare Images binding.
