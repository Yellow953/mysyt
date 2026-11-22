import React from 'react';
import {Composition} from 'remotion';
import {AlienLF, ALIEN_TOTAL} from './AlienLF';

export const AlienRoot: React.FC = () => (
  <>
    <Composition id="Alien30" component={AlienLF} durationInFrames={Math.round(ALIEN_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Alien60" component={AlienLF} durationInFrames={Math.round(ALIEN_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
