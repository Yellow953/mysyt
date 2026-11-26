import React from 'react';
import {Composition} from 'remotion';
import {BlkLF, BLK_TOTAL} from './BlkLF';
import {BlkPreview} from './BlkPreview';

export const BlkRoot: React.FC = () => (
  <>
    <Composition id="Blk30-with-audio" component={BlkPreview} durationInFrames={Math.round(BLK_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Blk30" component={BlkLF} durationInFrames={Math.round(BLK_TOTAL * 30)} fps={30} width={1920} height={1080} />
    <Composition id="Blk60" component={BlkLF} durationInFrames={Math.round(BLK_TOTAL * 60)} fps={60} width={1920} height={1080} />
  </>
);
