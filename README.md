# astro + better-auth prototype

A basic example of how to get auth working on Astro with better-auth.

## Getting started

Create a `.env` file with the following contents:

```sh
BETTER_AUTH_SECRET=<some-secret-value-of-your-choosing>
BETTER_AUTH_URL=http://localhost:4321
DATABASE_URL="file:./dev.db"
```

Then the following:

```sh
# Install
pnpm i
# Set up the database schema (dev.db = local sqlite db)
pnpm db:reset
# Run the dev server
pnpm dev
```
