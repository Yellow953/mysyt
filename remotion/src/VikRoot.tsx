import React from 'react';
import {Composition} from 'remotion';
import {VikLF, VIK_TOTAL} from './VikLF';
import {VikPreview} from './VikPreview';

export const VikRoot: React.FC = () => (
  <>
    <Composition id="Vik30-with-audio" component={VikPreview} durationInFrames={Math.round(VIK_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Vik30" component={VikLF} durationInFrames={Math.round(VIK_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Vik60" component={VikLF} durationInFrames={Math.round(VIK_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
