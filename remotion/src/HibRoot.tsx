import React from 'react';
import {Composition} from 'remotion';
import {HibLF, HIB_TOTAL} from './HibLF';

export const HibRoot: React.FC = () => (
  <>
    <Composition id="Hib30" component={HibLF} durationInFrames={Math.round(HIB_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Hib60" component={HibLF} durationInFrames={Math.round(HIB_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
