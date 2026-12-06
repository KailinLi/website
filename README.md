This is the source code to Jon Barron's public academic website: https://jonbarron.info/. You are welcome to clone this code for your own personal use, just please attribute the source to the original website or to this repo. If you do clone this website, feel free to add an attribution link to your own downstream website in index.html if you want.

## Maintaining the publication list

Edit `window.PUBLICATIONS` in `site-data.js`. Its order is the display order in both the list and the gallery. Each paper's `authors` array preserves the byline and its original contribution marks; `authorRole` sets the visual accent for Kailin Li.

Use `markerTitles` for paper-specific symbol meanings (for example, `{ "†": "Equal advising" }`). The symbols stay beside the names for every paper. An optional contribution legend (`noteHtml`) is shown only when Kailin Li is a first or corresponding author, including shared roles.

Add a verified personal, institutional, or scholarly profile once to `window.AUTHOR_PROFILES` in the same file. Authors without a verified URL display as plain text. For namesakes, use a paper-specific `profileOverrides` map (a URL for the correct person, or `null` to suppress the shared URL).

After changing gallery images, run `sh scripts/build-gallery-thumbnails.sh`. Run `node scripts/check-publications.cjs` to check the local assets and publication data, or add `--missing` to see which author names still lack a profile.
