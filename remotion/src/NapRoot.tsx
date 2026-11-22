import React from 'react';
import {Composition} from 'remotion';
import {NapLF, NAP_TOTAL} from './NapLF';

export const NapRoot: React.FC = () => (
  <>
    <Composition id="Nap30" component={NapLF} durationInFrames={Math.round(NAP_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Nap60" component={NapLF} durationInFrames={Math.round(NAP_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
