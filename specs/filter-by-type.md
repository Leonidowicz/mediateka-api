# Spec: Filter the list by type

Roadmap task: filter the list by type.

## Goal

A person can see only the items of one type in their list, such as only books or only games. A person who does not ask for a type sees the list as it is now.

## Behaviour

The **type filter** is the `type` query parameter of `GET /media`. Its values are the item types: `book`, `movie`, `series` and `game`.

Done when:

1. Without `type`, `GET /media` returns the same items as now.
2. With `type`, `GET /media` returns only the person's items of that type.
3. One request selects one type. A request with `type` given more than once gets a 400, as a request with `status` given more than once does now.
4. The type filter works together with the status filter: the list holds the items that have both the chosen type and the chosen status.
5. `sort`, `page` and `perPage` apply to the filtered items as they apply to the whole list now.
6. `totalItems` and `totalPages` count only the filtered items.
7. A request with an unknown or empty `type` value gets a 400 in the same format as an invalid `status`, and the message lists `book`, `movie`, `series` and `game`. Values are case-sensitive.
8. A misspelled parameter name, such as `types`, is ignored, as any unknown query parameter is now: the response is the list without the type filter.
9. The response format does not change, and the response does not state which filter it uses.
10. `docs/openapi.yaml` describes `type`, its values, how it combines with `status` and `sort`, and the 400 response.

## Edge cases

- `type=book&status=completed&sort=rating_desc`: completed books, highest rating first.
- The person has no items of the chosen type, or none with the chosen type and status: the response is the same empty page as now.
- A person asks for a page past the last one of the filtered list: the response is the same as now for such a page.
- `type=` with no value, `type=comic`, `type=Book` or `type=BOOK`: 400 with the list of accepted values.
- `type=book&type=movie`, or `type=book&type=book`: 400.
- `types=book`: the parameter is ignored, and the person sees their whole list.
- `types=book&status=planned`: `types` is ignored, and the person sees all their planned items.
- An item changes its type: from then on it appears under its new type only.

## Out of scope

- Selecting several types, or several statuses, in one request.
- Filters on other fields: title, rating, completion date.
- Counts of items per type.
- Any change to the item types or the rules they follow.
- Decisions on the open questions in `PRD.md`.
