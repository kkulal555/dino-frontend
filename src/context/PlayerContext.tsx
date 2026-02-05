'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { Video } from '@/data/videos';

interface PlayerContextType {
    currentVideo: Video | null;
    isPlaying: boolean;
    isMinimized: boolean;
    playVideo: (video: Video) => void;
    togglePlay: () => void;
    setIsPlaying: (playing: boolean) => void;
    minimizePlayer: () => void;
    maximizePlayer: () => void;
    closePlayer: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: ReactNode }) {
    const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);

    const playVideo = useCallback((video: Video) => {
        setCurrentVideo(video);
        setIsPlaying(true);
        setIsMinimized(false);
    }, []);

    const togglePlay = useCallback(() => {
        setIsPlaying((prev) => !prev);
    }, []);

    const minimizePlayer = useCallback(() => {
        setIsMinimized(true);
    }, []);

    const maximizePlayer = useCallback(() => {
        setIsMinimized(false);
    }, []);

    const closePlayer = useCallback(() => {
        setCurrentVideo(null);
        setIsPlaying(false);
        setIsMinimized(false);
    }, []);

    return (
        <PlayerContext.Provider
            value={{
                currentVideo,
                isPlaying,
                isMinimized,
                playVideo,
                togglePlay,
                setIsPlaying,
                minimizePlayer,
                maximizePlayer,
                closePlayer,
            }}
        >
            {children}
        </PlayerContext.Provider>
    );
}

export function usePlayer() {
    const context = useContext(PlayerContext);
    if (context === undefined) {
        throw new Error('usePlayer must be used within a PlayerProvider');
    }
    return context;
}
