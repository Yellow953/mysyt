import React from 'react';
import {Composition} from 'remotion';
import {SpcLF, SPC_TOTAL} from './SpcLF';

export const SpcRoot: React.FC = () => (
  <>
    <Composition id="Spc30" component={SpcLF} durationInFrames={Math.round(SPC_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Spc60" component={SpcLF} durationInFrames={Math.round(SPC_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
