#!/usr/bin/env bash
set -euo pipefail
# Requires ffmpeg and ffprobe. Produces compressed silent MP4s and WebP posters.
# Run from project root. Source media is never overwritten.
mkdir -p public/optimized public/posters
for input in public/videos/*.{mp4,mov}; do
  [[ -e "$input" ]] || continue
  base="$(basename "$input")"; slug="${base%.*}"
  ffmpeg -y -i "$input" -t 6 -vf "scale='min(1920,iw)':-2" -c:v libx264 -preset medium -b:v 2200k -maxrate 2500k -bufsize 5000k -an -movflags +faststart "public/optimized/${slug}.mp4"
  ffmpeg -y -i "$input" -t 6 -vf "scale='min(1920,iw)':-2" -c:v libvpx-vp9 -b:v 1500k -an "public/optimized/${slug}.webm"
  ffmpeg -y -ss 00:00:01 -i "$input" -frames:v 1 -vf "scale=1280:-2" "public/posters/${slug}.webp"
done
