import React from 'react';
import {Composition} from 'remotion';
import {WhatIfShort} from './WhatIfShort';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="WhatIfShort"
        component={WhatIfShort}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
