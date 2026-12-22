#!/usr/bin/env bash
# Rebuild with ffmpeg and the "materials" directory from the defense slides.
set -euo pipefail
source_dir=${1:?Supply the defense slides materials directory}
output=$(cd "$(dirname "$0")/../images/projects" && pwd)
# Publish complete files atomically so Jekyll never caches a partial MP4.
staging=$(mktemp -d "$output/.encoding.XXXXXX")
trap 'rm -rf "$staging"' EXIT
cd "$source_dir"

encode() {
  local clip=$1 poster=$2
  shift 2
  ffmpeg -nostdin -loglevel error -y "$@" -an -map_metadata -1 -c:v libx264 \
    -crf 18 -preset medium -pix_fmt yuv420p -movflags +faststart "$staging/$clip.mp4"
  ffmpeg -nostdin -loglevel error -y -ss "$poster" -i "$staging/$clip.mp4" \
    -frames:v 1 -quality 89 "$staging/$clip.webp"
  mv "$staging/$clip.mp4" "$staging/$clip.webp" "$output/"
}

# Both examples play together. Skip a hold imposed by the live narration.
tasks=polish-v79/media/delivery/benchmark131-balanced-4k60-hevc.mov
encode video-tasks 6.7 -t 15.1 -i "$tasks" -ss 14.3 -i "$tasks" -filter_complex \
  "[0:v]crop=1784:1696:80:436,select='lt(t,4.2)+gte(t,10.6)',setpts=N/(60*TB),fps=24[a];
   [1:v]crop=1784:1696:1864:436,fps=24[b];
   [a][b]hstack=shortest=1,scale=1560:742:flags=lanczos,setsar=1"

# Fit the full build, including the final return arrow, with balanced margins.
tables=polish-v70/unitable-motion
encode masked-tables 9 -i "$tables/training/delivery/slide118-4k60-hevc.mov" \
  -vf "crop=3776:1648:64:500,setpts=PTS/1.45,fps=24,scale=1512:660:flags=lanczos,setsar=1"
encode unitable 10.8 -i "$tables/modular/delivery/03-assemble-4k60-hevc.mov" \
  -vf "fps=24,crop=3728:1696:56:384,pad=3728:1840:0:72:color=0x2b2b2d,scale=1492:736:flags=lanczos,setsar=1"

# The slide pauses before each trajectory for narration. Keep the measured
# checkpoints and an end hold while bringing both paths into the first loop.
basin=polish-v50/motion41/delivery/slide41-4k60-hevc.mov
encode safety-basin 7.7 -ss 4.25 -t 6.15 -i "$basin" -ss 13.1 -t 9.55 -i "$basin" -filter_complex \
  "[0:v]crop=1632:1440:1120:416,setpts=(PTS-STARTPTS)/1.75,fps=30[a];
   [1:v]crop=1632:1440:1120:416,setpts=(PTS-STARTPTS)/1.9,fps=30[b];
   [a][b]concat=n=2:v=1:a=0,scale=1088:960:flags=lanczos,setsar=1"

# Recompose just the two examples for the 5:4 homepage card.
encode video-preview 6.7 -i "$output/video-tasks.mp4" -filter_complex \
  "[0:v]fps=18,split[a][b];
   [a]crop=716:344:48:164,scale=-2:224,pad=560:224:(ow-iw)/2:0:color=0x2b2b2d,setsar=1[top];
   [b]crop=604:344:908:164,scale=-2:224,pad=560:224:(ow-iw)/2:0:color=0x2b2b2d,setsar=1[bottom];
   [top][bottom]vstack"
