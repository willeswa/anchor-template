# @anchor/utils

Tiny cross-cutting utilities used by both `clients/web` and `functions/api`.

Keep this package small. If a helper only has one consumer, it belongs in that consumer's `lib/`.

## Contents

- `result.ts` — `Result<T, E>` discriminated union for typed errors.
- `time.ts` — `timeAgo`, `parseDuration`.
