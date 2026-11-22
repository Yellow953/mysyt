import React from 'react';
import {Composition} from 'remotion';
import {FallLF, FALL_TOTAL} from './FallLF';

export const FallRoot: React.FC = () => (
  <>
    <Composition id="Fall30" component={FallLF} durationInFrames={Math.round(FALL_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Fall60" component={FallLF} durationInFrames={Math.round(FALL_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
