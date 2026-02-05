'use client';

import React from 'react';
import { usePlayer } from '@/context/PlayerContext';
import VideoPlayer from './VideoPlayer';

export default function GlobalPlayer() {
    const { currentVideo } = usePlayer();

    if (!currentVideo) return null;

    return (
        <VideoPlayer />
    );
}
