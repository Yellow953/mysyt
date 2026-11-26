import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {BlkLF} from './BlkLF';
// Studio-preview only (never used by render scripts): visuals + the final mix so you can hear the voice.
export const BlkPreview: React.FC = () => (
  <AbsoluteFill>
    <BlkLF />
    <Audio src={staticFile('blk_preview_mix.wav')} />
  </AbsoluteFill>
);
