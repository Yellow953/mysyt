import React from 'react';
import {Composition} from 'remotion';
import {SpaLF, SPA_TOTAL} from './SpaLF';
import {SpaPreview} from './SpaPreview';

export const SpaRoot: React.FC = () => (
  <>
    <Composition id="Spa30-with-audio" component={SpaPreview} durationInFrames={Math.round(SPA_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Spa30" component={SpaLF} durationInFrames={Math.round(SPA_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Spa60" component={SpaLF} durationInFrames={Math.round(SPA_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
