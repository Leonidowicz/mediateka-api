# Spec: Sort the list by rating

Roadmap task: sort the list by rating.

## Goal

A person can see their list ordered by rating, best first or worst first, to find what they liked most or least. A person who does not ask for this order sees the list as it is now.

## Behaviour

Terms used below:

- **Default order**: newest first, by the time the item was created. `GET /media` uses it now.
- **Rating order**: the order a person asks `GET /media` for with the `sort` query parameter: `rating_desc` for highest rating first, `rating_asc` for lowest rating first.
- **Alphabetical order**: the order of titles defined in item 5.

Done when:

1. Without `sort`, `GET /media` returns items in the default order, as now.
2. `sort=rating_desc` and `sort=rating_asc` return items in rating order.
3. In rating order, items with a rating come first, by rating in the chosen direction. Items without a rating come after all rated items, in both directions.
4. Items with the same rating are in alphabetical order by title, in both directions. So are the items without a rating.
5. Alphabetical order:
   - Letter case does not matter.
   - Digits come before Latin letters, and Latin letters come before Cyrillic letters.
   - Ukrainian letters follow the Ukrainian alphabet: ґ after г, є after е, і and ї after и.
   - Numbers in titles compare as numbers: `9` comes before `10`.
   - A leading article is an ordinary word: `The Witcher` sorts under T.
   - Every other character, such as spaces, punctuation, the apostrophe, letters with diacritics, letters outside the Ukrainian alphabet and other alphabets, follows the standard collation order for the Ukrainian language. The rules above take precedence over it.
6. Items with the same rating and the same title, letter case aside, are in the default order.
7. Rating order works together with the status filter: the filter decides which items are in the list, the order decides their sequence. `page` and `perPage` work as they do now.
8. While the data does not change, every request returns the same order, so paging through the list shows each item exactly once.
9. A request with an empty or unknown `sort` value gets a 400 in the format of the other validation errors, and the message lists `rating_desc` and `rating_asc`.
10. The response format does not change, and the response does not state which order it uses.
11. `docs/openapi.yaml` describes `sort`, its values, the rules in items 3 to 6 and the 400 response.

## Edge cases

- A person filters by `planned` or `in_progress` and asks for rating order: no item has a rating, so the page is in alphabetical order by title.
- A completed item has no rating: it comes after the rated items, among the other items without a rating.
- Every item has the same rating: the list is in alphabetical order by title.
- Two items are titled `apple` and `Apple` and have the same rating: they count as the same title, so the newer one comes first.
- The same title with the same rating appears twice, for example `Dune` as a book and as a movie: the newer one comes first.
- Titles `Part 9` and `Part 10` with the same rating: `Part 9` comes first.
- `The Witcher` and `Tomb Raider` with the same rating: both sort under T, and `The Witcher` comes first.
- A title starts with a quote, a space or a letter such as `ё`: it takes its place by the standard Ukrainian collation order.
- A title has a stress mark (`За́мок`), a soft hyphen or a zero-width space: these characters do not change its place, and Latin letters still come before Cyrillic letters.
- A person sends `sort=` with no value, or a value such as `rating` or `RATING_DESC`: the API answers 400 and lists the accepted values.
- The list is empty, or the status filter matches nothing: the response is the same empty page as now.
- A person asks for a page past the last one in rating order: the response is the same as now for such a page.
- An item stops being completed: the API erases its rating now, so the item moves to the items without a rating. The order uses the rating the item has.

## Out of scope

- Sorting by other fields: title, completion date, type, update time.
- A combination of several orders chosen by the person.
- Any change to the default order.
- Filtering by type: a separate task in `ROADMAP.md`.
- Decisions on the open questions in `PRD.md`, duplicate titles and what happens to the rating when an item stops being completed among them.
