# Mediateka: product requirements

## Product

Mediateka keeps a personal list of books, movies, series and games: what a person plans to start, what is in progress and what is completed.

Each user is one person who keeps their own list. The product is a REST API without a frontend. It is a learning project and runs only locally.

## Main functions

- Register, log in, log out and see the current user.
- Add an item with a title, a type and, optionally, a status and a rating.
- View the list page by page, newest first, and filter it by status.
- View, change and delete one item.

## Business rules

### Confirmed by the owner

- Users do not see each other's items.
- A rating is an integer from 1 to 5.
- Only completed items have a rating.

The owner knows of no other rules or functions.

### Taken from the code

The code works this way. The owner has not confirmed these rules one by one.

- An item has one type: book, movie, series or game. All types follow the same rules.
- An item has one status: planned, in progress or completed. A new item is planned unless the user sets another status. Any status can change to any other.
- A rating is optional for a completed item.
- Only completed items have a completion date.
- All list functions require login. Another user's item looks the same as an item that does not exist.
- One email address can have only one account. Letter case in the address does not matter.

## Open questions

The owner has not decided these. "Now" describes the current code, not a requirement.

1. Should the rating and the completion date be lost for good when an item stops being completed? Now: both are erased.
2. What should happen when a person rewatches, rereads or replays an item? Now: there is no support for this.
3. Can a user remove the rating and keep the item completed? Now: no, only replace it.
4. Can a user set or correct the completion date? Now: no, the server sets it to the moment the item becomes completed.
5. Can a list contain the same title with the same type twice? Now: yes.
6. Which limits are intended? Now: title up to 100 characters, up to 100 items per page (20 by default), password of at least 8 characters, session of 7 days.
7. What comes next for the product?
