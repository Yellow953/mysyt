import React from 'react';
import {AbsoluteFill, Audio, staticFile} from 'remotion';
import {SpaLF} from './SpaLF';
// Studio-preview only (render scripts never use it): visuals + final mix.
export const SpaPreview: React.FC = () => (
  <AbsoluteFill>
    <SpaLF />
    <Audio src={staticFile('spa_preview_mix.wav')} />
  </AbsoluteFill>
);
