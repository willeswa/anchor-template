# @anchor/shared-types

Zod schemas + inferred TypeScript types shared between `clients/web` and `functions/api`.

Pattern: define the Zod schema, export it, then `export type X = z.infer<typeof schema>`. Both sides import from here. The schema is the source of truth; runtime parsing happens at trust boundaries (API responses on the client, request bodies on the server).
