#!/bin/bash
# bash engine/publish_media.sh stories/<id>  -> prints the public URL of build/video.mp4
# The media branch holds ONE commit with only the newest video, so the repository stays small.
set -euo pipefail
R=$(git rev-parse --show-toplevel); ID=$(basename "$1"); F="$R/stories/$ID/build/video.mp4"; test -s "$F"
export GIT_INDEX_FILE=$(mktemp -u); B=$(git hash-object -w "$F"); git update-index --add --cacheinfo 100644,"$B","$ID.mp4"
C=$(git commit-tree "$(git write-tree)" -m "Video $ID"); unset GIT_INDEX_FILE
git push -q --force origin "$C:refs/heads/media"
O=$(git remote get-url origin | sed -E 's#.*[/:]([^/]+/[^/]+)$#\1#; s#\.git$##'); echo "https://raw.githubusercontent.com/$O/$C/$ID.mp4"
