import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {VikLF} from './VikLF';
// Studio-preview only (render scripts never use it): visuals + final mix.
export const VikPreview: React.FC = () => (
  <AbsoluteFill>
    <VikLF />
    <Audio src={staticFile('vik_preview_mix.wav')} />
  </AbsoluteFill>
);
