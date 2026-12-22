// Alphabetical order of titles, as `specs/sort-by-rating.md` defines it.
// The Ukrainian collation gives the Ukrainian alphabet, numbers compared as
// numbers and the standard place of every other character, but it puts
// Cyrillic before Latin. The spec wants Latin first, so the comparison swaps
// the two scripts at the first letter where the titles differ.
const collator = new Intl.Collator("uk", {
  numeric: true,
  sensitivity: "accent",
});
// Equal for characters that differ only in case or diacritics.
const baseCollator = new Intl.Collator("uk", { sensitivity: "base" });

const LATIN_LETTER = /^\p{Script=Latin}$/u;
const CYRILLIC_LETTER = /^\p{Script=Cyrillic}$/u;

// Characters the collation ignores, such as a stress mark, a soft hyphen or a
// zero-width space, are left out so the same letters of both titles line up.
function significantChars(title: string): string[] {
  return Array.from(title.normalize("NFC")).filter(
    (char) => baseCollator.compare(char, "") !== 0,
  );
}

function compareScripts(a: string, b: string): number {
  const charsA = significantChars(a);
  const charsB = significantChars(b);
  const length = Math.min(charsA.length, charsB.length);
  for (let i = 0; i < length; i++) {
    const charA = charsA[i] ?? "";
    const charB = charsB[i] ?? "";
    if (baseCollator.compare(charA, charB) === 0) {
      continue;
    }
    if (LATIN_LETTER.test(charA) && CYRILLIC_LETTER.test(charB)) {
      return -1;
    }
    if (CYRILLIC_LETTER.test(charA) && LATIN_LETTER.test(charB)) {
      return 1;
    }
    return 0;
  }
  return 0;
}

// Letter case does not matter: titles that differ only in case compare as 0.
export function compareTitles(a: string, b: string): number {
  return compareScripts(a, b) || collator.compare(a, b);
}
