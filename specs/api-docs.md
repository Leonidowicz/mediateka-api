# Spec: API documentation

Roadmap task: an OpenAPI description in `docs/openapi.yaml` and a Swagger UI page; when an endpoint changes, the description is updated together with the code.

## Goal

A person who runs the server locally can read the whole API in a browser and send requests to it from the same page, without reading the code. The description matches the API as it works now.

## Behaviour

Done when:

1. `docs/openapi.yaml` describes all 9 endpoints: `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /auth/me`, `GET /media`, `POST /media`, `GET /media/{id}`, `PATCH /media/{id}` and `DELETE /media/{id}`.
2. The description states the current behaviour of the API exactly, every limit included: lengths, ranges, defaults, page sizes, the session lifetime and the completion rule. It carries no notes about whether a rule is confirmed. Product decisions live in `PRD.md`.
3. The Swagger UI page opens at `http://localhost:3000/docs` and at `http://localhost:3000/docs/`, and the description itself is served at `http://localhost:3000/docs/openapi.yaml`.
4. Both addresses work without login and under every `NODE_ENV`.
5. "Try it out" works on every endpoint. After `POST /auth/login` on the page, the protected endpoints answer as for a signed-in user.
6. Every request with a body has an example body with plausible values that pass validation.
7. The example body of `POST /auth/login` holds the demo user, `demo@example.com` and `password123`, so a person signs in without typing.
8. The example body of `POST /auth/register` holds a new email address, not the demo user's, so registration from the example succeeds.
9. The introduction of the description explains how to sign in on the page and warns that requests from the page change the data in the local database.
10. Every endpoint lists each status it can return, with the reason for each.
11. The two error formats are described once, as shared schemas: `{ "message" }` and `{ "message", "errors" }`. The second comes with an example of a 400 response.
12. The introduction describes, once for all endpoints, the 500 response, the 404 `Route not found` response for an unknown address, and the errors of reading a JSON body: 400 for a body that is not valid JSON or is not a JSON object or array, 413 for a body that is too large, 415 for an unsupported charset or encoding. An endpoint lists 400 only where it validates its input.
13. `README.md` has an "API documentation" section: the page opens at `/docs` after `npm run dev`, the YAML is at `/docs/openapi.yaml`, a person can sign in as the demo user on the page, requests change the data in `dev.db`, and `npm run db:reset` restores the demo data. The `curl` section stays as it is.
14. The Docs section of `CLAUDE.md` has a line saying that `docs/openapi.yaml` is updated whenever an endpoint changes.

## Edge cases

- A person opens `/docs` signed out: the page and the description load.
- A person opens `/docs/` with a trailing slash: the same page opens.
- The project lives in a folder whose name starts with a dot, such as a worktree under `.claude/worktrees/`: the page, its files and the description load as anywhere else.
- A person opens another address under `/docs` that the page does not need: the API answers 404 `Route not found`, as for any unknown address.
- A person sends the example of `POST /auth/register` a second time: the email is already taken, and the API answers 409, as the description says.
- A person sends a request to a protected endpoint from the page before signing in: the API answers 401, as the description says.
- A person deletes or changes items from the page: the change is real and stays in `dev.db` until `npm run db:reset`.
- A person signs out from the page: the next requests to protected endpoints answer 401.
- An endpoint changes later: its description changes in the same change.

## Out of scope

- An automated check that the description matches the API.
- Changes to the behaviour of the API.
- Fixes for defects found while describing the API, a 500 response in place of a 400 among them. The description shows the API as it is.
