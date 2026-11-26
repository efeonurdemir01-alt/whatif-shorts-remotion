# What If Shorts — Remotion Starter

A small starter project for creating vertical animated explainer videos.

## Requirements
- Node.js 22 or later recommended
- npm
- A computer capable of rendering video

## Install
```bash
npm install
```

## Preview
```bash
npm run dev
```

## Export an MP4
```bash
npm run render
```

The output is written to `out/whatif-short.mp4`.

## Customize
Edit `src/WhatIfShort.tsx` to change the scene text, character animation, colors, and timing. Edit `src/Root.tsx` to change the composition duration or dimensions.

## Notes
- The sample is a simple code-generated animation, not photorealistic AI video.
- Remotion renders MP4 using its rendering pipeline and FFmpeg-based encoding.
- This repository's starter code is MIT-licensed. Remotion has its own licensing terms; check https://www.remotion.dev/license before using it, especially for commercial use.
