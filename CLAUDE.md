# mediateka-api

REST API for personal media lists. Setup, scripts and curl examples are in `README.md`.

## Docs

- `PRD.md`: product scope, business rules and open questions. Read it before you add or change API behaviour, or write tests or docs that state a business rule. If the task depends on an open question listed there, ask the user: the current code behaviour is not a decision.
- `ROADMAP.md`: read it when you choose or start the next task.
- `docs/openapi.yaml`: the API description served at `/docs`. Update it in the same change as any endpoint.
- `specs/`: one spec per feature. Read the feature's spec before you start or change that feature.

## Checks

Run all three after every change. They only read files.

```sh
npm run lint
npm run typecheck
npm run format:check
```

`format:check` covers Markdown too. To fix formatting, run `npx prettier --write <file>` on the files you changed.

## Reuse these

Request handling:

- `validate({ body, query, params })` in `src/middleware/validate.ts`: validates every request input against a Zod schema.
- `authenticate` and `getAuthUser(res)` in `src/middleware/authenticate.ts`: protect a route and read the signed-in user. `mediaRouter` already applies `authenticate` to all its routes.
- `readSessionToken`, `setSessionCookie` and `clearSessionCookie` in the same file: all access to the session cookie.
- `errorHandler` in `src/middleware/error-handler.ts`: builds every error response. Throw `createError(status, message)` from `http-errors`, or a `ZodError` for a 400 with per-field `errors`.

Domain and infrastructure:

- `applyCompletionRule(current, changes, now)` in `src/media/completion-rule.ts`: the only source of `status`, `rating` and `completedAt` values for a write.
- `hashToken` in `src/helpers/hash-token.ts`: session tokens are stored only as this hash.
- `mediaSelect` in `src/media/media.service.ts`: the fields a media response exposes. It leaves out `userId`.
- `prisma` in `src/db/prisma.ts`, `env` in `src/config/env.ts`, `logger` in `src/logger.ts`: shared instances.

Schemas (extend these, and infer input types from them with `z.infer`):

- `src/media/media.schema.ts`: `createMediaSchema`, `updateMediaSchema`, `listMediaQuerySchema`, `mediaIdParamsSchema`, and the field schemas `ratingSchema`, `mediaTypeSchema`, `mediaStatusSchema`.
- `src/auth/auth.schema.ts`: `registerSchema`, `loginSchema`.

## Pitfalls

- **Data loss:** `npm run db:reset` deletes all data in `dev.db`. Run it only when the user asks.
- **Vitest touches the disk:** there are no tests and no `test` script yet, but Vitest is configured. Its global setup deletes `test.db` and recreates it with migrations, without seed data.
- **Parsed input location:** `validate` puts the parsed body in `req.body`, but the parsed query and params in `res.locals.query` and `res.locals.params`. `req.query` and `req.params` stay raw strings.
- **Rating rule is outside the schemas:** they check only that `rating` is an integer from 1 to 5. `applyCompletionRule` rejects a rating on an item that is not completed. The database enforces neither.
- **Ownership is per query:** nothing scopes media queries globally. Put `userId` in the `where` of every `MediaItem` query.
- **The seed bypasses the app:** `prisma/seed.ts` writes straight to Prisma and repeats the completion rule by hand. Update it when the rule or the schema changes.
- **Generated client:** `generated/prisma` is ignored by git. After you change `prisma/schema.prisma`, it needs `npx prisma generate`.
- **No build step:** Node runs the `.ts` files directly. Use `.ts` extensions in relative imports, and only erasable syntax (a union or `as const` object in place of `enum`).
- **Environment at import time:** importing `src/app.ts` loads `src/config/env.ts`, which exits the process if `DATABASE_URL` is missing. Run one-off scripts with `node --env-file=.env`.
