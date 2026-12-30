#!/bin/bash
# bash engine/publish_media.sh stories/<id> [branch]  -> prints the public URL of build/video.mp4
# The branch (default: media) holds ONE commit with only the newest video, so the repository stays small.
# Long videos that may wait for a later upload use the branch media-long, so a Short cannot overwrite them.
set -euo pipefail
R=$(git rev-parse --show-toplevel); ID=$(basename "$1"); F="$R/stories/$ID/build/video.mp4"; test -s "$F"
export GIT_INDEX_FILE=$(mktemp -u); B=$(git hash-object -w "$F"); git update-index --add --cacheinfo 100644,"$B","$ID.mp4"
C=$(git commit-tree "$(git write-tree)" -m "Video $ID"); unset GIT_INDEX_FILE
BR="${2:-media}"; git push -q --force origin "$C:refs/heads/$BR"
O=$(git remote get-url origin | sed -E 's#.*[/:]([^/]+/[^/]+)$#\1#; s#\.git$##'); echo "https://raw.githubusercontent.com/$O/$C/$ID.mp4"
