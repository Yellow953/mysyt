import React from 'react';
import {Composition} from 'remotion';
import {HospLF, HOSP_TOTAL} from './HospLF';

export const HospRoot: React.FC = () => (
  <>
    <Composition id="Hosp30" component={HospLF} durationInFrames={Math.round(HOSP_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Hosp60" component={HospLF} durationInFrames={Math.round(HOSP_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
