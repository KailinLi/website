#!/usr/bin/env sh
set -eu

ROOT_DIR=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
OUT_DIR="$ROOT_DIR/images/gallery"
MANIFEST="$ROOT_DIR/site-gallery.js"
CWEBP_BIN="${CWEBP_BIN:-cwebp}"
WIDTH="${GALLERY_THUMB_WIDTH:-640}"
QUALITY="${GALLERY_THUMB_QUALITY:-76}"
mkdir -p "$OUT_DIR"
TEMP_DIR=$(mktemp -d "$OUT_DIR/.build.XXXXXX")
trap 'rm -rf "$TEMP_DIR"' EXIT
SOURCE_LIST="$TEMP_DIR/sources.tsv"
TMP_MANIFEST="$TEMP_DIR/site-gallery.js"

node - "$ROOT_DIR/site-data.js" > "$SOURCE_LIST" <<'JS'
global.window = {};
require(process.argv[2]);
for (const { id, media = {} } of window.PUBLICATIONS) {
  const source = media.gallerySource || media.image || media.hoverImage;
  if (source) console.log(id + "\t" + source);
}
JS

printf 'window.PUBLICATION_GALLERY = {\n' > "$TMP_MANIFEST"
first=1

while IFS='	' read -r id source; do
  case "$source" in
    http:*|https:*|//*)
      continue
      ;;
  esac

  input="$ROOT_DIR/$source"
  output="$OUT_DIR/$id.webp"

  if [ ! -f "$input" ]; then
    printf 'Missing gallery source: %s\n' "$source" >&2
    exit 1
  fi

  "$CWEBP_BIN" -quiet -q "$QUALITY" -metadata none -resize "$WIDTH" 0 "$input" -o "$TEMP_DIR/$id.webp"
  pixel_width=$(sips -g pixelWidth "$TEMP_DIR/$id.webp" | awk '/pixelWidth/ { print $2 }')
  pixel_height=$(sips -g pixelHeight "$TEMP_DIR/$id.webp" | awk '/pixelHeight/ { print $2 }')

  if [ "$first" -eq 0 ]; then
    printf ',\n' >> "$TMP_MANIFEST"
  fi

  first=0
  printf '  "%s": { "src": "images/gallery/%s.webp", "width": %s, "height": %s }' \
    "$id" "$id" "$pixel_width" "$pixel_height" >> "$TMP_MANIFEST"
  printf 'Generated %s\n' "${output#$ROOT_DIR/}"
done < "$SOURCE_LIST"

printf '\n};\n' >> "$TMP_MANIFEST"
for thumbnail in "$TEMP_DIR"/*.webp; do
  [ ! -f "$thumbnail" ] || mv "$thumbnail" "$OUT_DIR/"
done
mv "$TMP_MANIFEST" "$MANIFEST"
printf 'Generated %s\n' "${MANIFEST#$ROOT_DIR/}"
