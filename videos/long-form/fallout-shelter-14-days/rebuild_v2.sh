#!/bin/bash
# fallout v2 rebuild (Gary trimmed, nuke images, new music auditions). Safe to re-run.
set -e
cd /Users/yellow/Projects/MrYellowScarf; PY=.venv/bin/python; V=videos/long-form/fallout-shelter-14-days
$PY scripts/long-form/fall_data.py
$PY scripts/shared/build_voice.py $V
$PY scripts/long-form/timeline_fall.py
$PY scripts/long-form/mix_fall.py "Trudging Along - Godmode.mp3" mix
cp $V/audio/mix.wav $V/audio/mix_trudging.wav
$PY scripts/long-form/mix_fall.py "Resolution Or Reflection - The Grey Room, Clark Sims.mp3" mix_resolution
$PY scripts/long-form/mix_fall.py "Los Encinos - Quincas Moreira.mp3" mix_encinos
echo REBUILD_DONE
