#!/bin/sh
# Usage: fetch.sh N...  ->  $ATLAS_WORK/full/N.jpg
# The part of atlas sheet N that covers this chapter, at full resolution, from the Library of
# Congress image service (the item is map51000141; www.loc.gov itself turns scripts away, the
# image service does not). One request at a time.
# Sheet 105 (30 September) is printed on a base map cut further west than the October sheets,
# so the same ground sits elsewhere on the page.
WORK=${ATLAS_WORK:-$(dirname "$0")/work}
mkdir -p "$WORK/full"
for N in "$@"; do
  [ -s "$WORK/full/$N.jpg" ] && { echo "$N cached"; continue; }
  case "$N" in 105) REGION=pct:44,43.5,56,33 ;; *) REGION=pct:10.5,42.5,48.5,28.5 ;; esac
  ID=$(printf 'service:gmd:gmd7m:g7001m:g7001sm:gct00491:ca%06d' "$N")
  CODE=$(curl -sL -A "map-research/1.0 (historical map study)" --max-time 300 -o "$WORK/full/$N.tmp" -w "%{http_code}" \
    "https://tile.loc.gov/image-services/iiif/$ID/$REGION/full/0/default.jpg")
  if [ "$CODE" = "200" ]; then mv "$WORK/full/$N.tmp" "$WORK/full/$N.jpg"; echo "$N ok"; else rm -f "$WORK/full/$N.tmp"; echo "$N failed: http $CODE"; fi
  sleep 2
done
