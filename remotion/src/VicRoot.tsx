import React from 'react';
import {Composition} from 'remotion';
import {VicLF, VIC_TOTAL} from './VicLF';

export const VicRoot: React.FC = () => (
  <>
    <Composition id="Vic30" component={VicLF} durationInFrames={Math.round(VIC_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Vic60" component={VicLF} durationInFrames={Math.round(VIC_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
