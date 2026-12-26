import React from 'react';
import {AbsoluteFill, Audio, Composition, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {AUDIO_END, FPS, SceneId, T, TOTAL} from './data/scenes';
import {clamp, ease} from './styles/theme';
import {S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11} from './scenes/part7a';
import {S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22} from './scenes/part7b';

const SCENES: Record<SceneId, React.FC> = {S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22};

const Video: React.FC = () => {
  const f = useCurrentFrame();
  const fade = Math.max(interpolate(f, [0, 12], [1, 0], clamp), interpolate(f, [AUDIO_END, TOTAL - 1], [0, 1], {...clamp, easing: ease}));
  return (
    <AbsoluteFill style={{background: '#070B1F'}}>
      {(Object.keys(SCENES) as SceneId[]).map((id) => {
        const Scene = SCENES[id];
        return <Sequence key={id} name={id} from={T[id][0]} durationInFrames={T[id][1] - T[id][0]}><Scene /></Sequence>;
      })}
      <AbsoluteFill style={{background: '#070B1F', opacity: fade}} />
      <Audio src={staticFile('audio/voiceover.mp3')} />
    </AbsoluteFill>
  );
};
export const Root: React.FC = () => <Composition id="Part7" component={Video} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />;
