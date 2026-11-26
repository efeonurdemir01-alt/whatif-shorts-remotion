import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const scenes = [
  {start: 0, end: 150, title: 'WHAT IF', subtitle: 'Nobody could lie?', caption: 'Imagine a world where every person tells the truth.'},
  {start: 150, end: 300, title: 'NO MORE SECRETS', subtitle: 'Every answer is honest.', caption: 'Friendships, school, and everyday life would change overnight.'},
  {start: 300, end: 450, title: 'WOULD IT BE BETTER?', subtitle: 'Or much harder?', caption: 'The truth can help us… but timing and kindness still matter.'},
];

const StickFigure: React.FC<{frame: number}> = ({frame}) => {
  const bob = Math.sin(frame / 9) * 12;
  const arm = Math.sin(frame / 12) * 18;
  return (
    <svg width="420" height="520" viewBox="0 0 420 520">
      <g transform={`translate(0 ${bob})`} fill="none" stroke="#151515" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="210" cy="105" r="62" fill="#fff" />
        <path d="M210 168 L210 335" />
        <path d={`M210 220 L115 ${255 + arm}`} />
        <path d={`M210 220 L305 ${255 - arm}`} />
        <path d="M210 335 L135 470" />
        <path d="M210 335 L285 470" />
      </g>
      <path d="M160 170 Q210 190 260 170 L275 250 Q210 280 145 250 Z" fill="#E87532" stroke="#151515" strokeWidth="9" />
    </svg>
  );
};

export const WhatIfShort: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const scene = scenes.find((s) => frame >= s.start && frame < s.end) ?? scenes[2];
  const local = frame - scene.start;
  const opacity = interpolate(local, [0, 12, 130, 150], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const y = interpolate(local, [0, 18], [50, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const secondsLeft = Math.ceil((450 - frame) / fps);

  return (
    <AbsoluteFill style={{backgroundColor: '#FAFAF7', color: '#151515', fontFamily: 'Arial, sans-serif', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{position: 'absolute', top: 90, left: 70, right: 70, display: 'flex', justifyContent: 'space-between', fontSize: 28, fontWeight: 700, letterSpacing: 3}}>
        <span>WHAT IF?</span><span>{secondsLeft}s</span>
      </div>
      <div style={{position: 'absolute', top: 260, opacity, transform: `translateY(${y}px)`, textAlign: 'center', width: '90%'}}>
        <div style={{fontSize: 74, fontWeight: 900, letterSpacing: 2}}>{scene.title}</div>
        <div style={{fontSize: 48, fontWeight: 700, marginTop: 22, color: '#E87532'}}>{scene.subtitle}</div>
      </div>
      <div style={{position: 'absolute', top: 650}}>
        <StickFigure frame={frame} />
      </div>
      <div style={{position: 'absolute', bottom: 260, left: 90, right: 90, textAlign: 'center', fontSize: 43, lineHeight: 1.25, fontWeight: 700, opacity}}>
        {scene.caption}
      </div>
      <div style={{position: 'absolute', bottom: 100, left: 70, right: 70, height: 12, background: '#deded8', borderRadius: 20, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${(frame / 449) * 100}%`, background: '#E87532'}} />
      </div>
    </AbsoluteFill>
  );
};
