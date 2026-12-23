# Mediateka: product requirements

## Product

Mediateka keeps a personal list of books, movies, series and games: what a person plans to start, what is in progress and what is completed.

Each user is one person who keeps their own list. The product is a REST API without a frontend. It is a learning project and runs only locally.

## Main functions

- Register, log in, log out and see the current user.
- Add an item with a title, a type and, optionally, a status and a rating.
- View the list page by page, newest first or sorted by rating, and filter it by type and status.
- View, change and delete one item.

## Business rules

### Confirmed by the owner

- Users do not see each other's items.
- A rating is an integer from 1 to 5.
- Only completed items have a rating.

The owner knows of no other rules or functions.

### Taken from the code

The code works this way. The owner has not confirmed these rules one by one.

- An item has one type: book, movie, series or game (`prisma/schema.prisma:11-16`, `prisma/schema.prisma:45`, `src/media/media.schema.ts:4`, `src/media/media.schema.ts:15`). All types follow the same rules (`src/media/completion-rule.ts:10-19`).
- An item has one status: planned, in progress or completed (`prisma/schema.prisma:18-22`, `prisma/schema.prisma:46`, `src/media/media.schema.ts:5`). A new item is planned unless the user sets another status (`src/media/media.schema.ts:16`). Any status can change to any other (`src/media/media.schema.ts:24`, `src/media/completion-rule.ts:20-43`).
- A rating is optional for a completed item (`src/media/media.schema.ts:17`, `src/media/completion-rule.ts:43`).
- Only completed items have a completion date (`src/media/completion-rule.ts:32`, `src/media/completion-rule.ts:43`).
- All list functions require login (`src/media/media.router.ts:14`, `src/middleware/authenticate.ts:40-44`). Another user's item looks the same as an item that does not exist (`src/media/media.service.ts:104-110`, `src/media/media.service.ts:137`, `src/media/media.service.ts:157-162`).
- One email address can have only one account (`prisma/schema.prisma:26`, `src/auth/auth.service.ts:48-53`). Letter case in the address does not matter (`src/auth/auth.schema.ts:3`, `src/auth/auth.schema.ts:6`, `src/auth/auth.schema.ts:11`).

## Open questions

The owner has not decided these. "Now" describes the current code, not a requirement.

1. Should the rating and the completion date be lost for good when an item stops being completed? Now: both are erased.
2. What should happen when a person rewatches, rereads or replays an item? Now: there is no support for this.
3. Can a user remove the rating and keep the item completed? Now: no, only replace it.
4. Can a user set or correct the completion date? Now: no, the server sets it to the moment the item becomes completed.
5. Can a list contain the same title with the same type twice? Now: yes.
6. Which limits are intended? Now: title up to 100 characters, up to 100 items per page (20 by default), password of at least 8 characters, session of 7 days.
7. What comes next for the product?
