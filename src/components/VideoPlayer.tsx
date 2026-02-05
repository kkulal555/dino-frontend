'use client';

import React, { useRef, useEffect, useState } from 'react';
import { usePlayer } from '@/context/PlayerContext';
import { motion, useMotionValue, PanInfo } from 'framer-motion';
import { Play, Pause, X, ChevronDown, SkipBack, SkipForward, Maximize2 } from 'lucide-react';
import { clsx } from 'clsx';
import RelatedVideos from './RelatedVideos';

export default function VideoPlayer() {
    const { currentVideo, isMinimized, minimizePlayer, maximizePlayer, closePlayer, isPlaying, togglePlay, setIsPlaying } = usePlayer();
    const videoRef = useRef<HTMLVideoElement>(null);

    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [showControls, setShowControls] = useState(true);
    const controlsTimeoutRef = useRef<NodeJS.Timeout>(null);

    const isYouTube = currentVideo?.mediaType === 'YOUTUBE';

    useEffect(() => {
        if (!isYouTube && videoRef.current) {
            if (isPlaying) {
                videoRef.current.play().catch(() => setIsPlaying(false));
            } else {
                videoRef.current.pause();
            }
        }
    }, [isPlaying, setIsPlaying, currentVideo, isYouTube]);

    const togglePiP = async () => {
        if (document.pictureInPictureElement) {
            await document.exitPictureInPicture();
        } else if (videoRef.current && !isYouTube) {
            await videoRef.current.requestPictureInPicture();
        }
    };

    useEffect(() => {
        const show = () => {
            setShowControls(true);
            if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
            if (isPlaying && !isMinimized) {
                controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
            }
        };

        window.addEventListener('mousemove', show);
        window.addEventListener('touchstart', show);
        show();

        return () => {
            window.removeEventListener('mousemove', show);
            window.removeEventListener('touchstart', show);
            if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
        };
    }, [isPlaying, isMinimized]);

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            setCurrentTime(videoRef.current.currentTime);
            setProgress((videoRef.current.currentTime / videoRef.current.duration) * 100);
        }
    };

    const handleLoadedMetadata = () => {
        if (videoRef.current) {
            setDuration(videoRef.current.duration);
        }
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = (parseFloat(e.target.value) / 100) * duration;
        if (videoRef.current) {
            videoRef.current.currentTime = time;
            setCurrentTime(time);
            setProgress(parseFloat(e.target.value));
        }
    };

    const skip = (seconds: number) => {
        if (videoRef.current) {
            videoRef.current.currentTime += seconds;
        }
    };

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
    };

    const dragY = useMotionValue(0);
    const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
        if ((info.offset.y > 100 || info.velocity.y > 200) && !isMinimized) {
            minimizePlayer();
        }
    };

    if (!currentVideo) return null;

    return (
        <>
            {!isMinimized && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black z-40"
                    onClick={minimizePlayer}
                />
            )}

            <motion.div
                layout
                initial={isMinimized ? { y: 0, scale: 0.5 } : { y: '100%' }}
                animate={{
                    y: 0,
                    scale: 1,
                    top: isMinimized ? 'auto' : 0,
                    left: isMinimized ? 'auto' : 0,
                    bottom: isMinimized ? 24 : 0,
                    right: isMinimized ? 24 : 0,
                    width: isMinimized ? 320 : '100%',
                    height: isMinimized ? 180 : '100%',
                }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                drag={isMinimized ? false : "y"}
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.5 }}
                onDragEnd={handleDragEnd}
                className={clsx(
                    "fixed z-50 overflow-hidden shadow-2xl bg-black",
                    isMinimized ? "rounded-xl cursor-pointer" : "inset-0 flex flex-col"
                )}
                onClick={() => isMinimized && maximizePlayer()}
                style={{ y: isMinimized ? 0 : dragY }}
            >
                {!isMinimized && (
                    <div className="absolute top-2 left-0 right-0 z-50 flex justify-center pointer-events-none">
                        <div className="w-12 h-1 bg-white/30 rounded-full" />
                    </div>
                )}

                <div className={clsx("relative w-full", isMinimized ? "h-full" : "aspect-video bg-black shrink-0")}>
                    {isYouTube ? (
                        <iframe
                            src={`${currentVideo.videoUrl}?autoplay=1&controls=1`}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <video
                            ref={videoRef}
                            src={currentVideo.videoUrl}
                            className="w-full h-full object-contain bg-black"
                            playsInline
                            onTimeUpdate={handleTimeUpdate}
                            onLoadedMetadata={handleLoadedMetadata}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (isMinimized) maximizePlayer();
                                else togglePlay();
                            }}
                        />
                    )}

                    {isMinimized && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 hover:opacity-100 transition-opacity">
                            {!isYouTube && (
                                <button onClick={(e) => { e.stopPropagation(); togglePlay(); }} className="text-white hover:scale-110 transition">
                                    {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                                </button>
                            )}
                            <button onClick={(e) => { e.stopPropagation(); closePlayer(); }} className="text-white hover:scale-110 transition">
                                <X size={24} />
                            </button>
                        </div>
                    )}

                    {!isMinimized && !isYouTube && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: showControls ? 1 : 0 }}
                            className="absolute inset-0 bg-linear-to-b from-black/60 via-transparent to-black/60 flex flex-col justify-between p-4 pointer-events-none"
                        >
                            <div className="flex justify-between items-start pointer-events-auto">
                                <button onClick={(e) => { e.stopPropagation(); minimizePlayer(); }} className="p-2 text-white hover:bg-white/20 rounded-full">
                                    <ChevronDown size={28} />
                                </button>
                                <div className="flex gap-4">
                                    <button onClick={(e) => { e.stopPropagation(); togglePiP(); }} className="p-2 text-white hover:bg-white/20 rounded-full">
                                        <Maximize2 size={24} />
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); closePlayer(); }} className="p-2 text-white hover:bg-white/20 rounded-full">
                                        <X size={24} />
                                    </button>
                                </div>
                            </div>

                            <div className="absolute inset-0 flex items-center justify-center gap-12 pointer-events-auto">
                                <button onClick={(e) => { e.stopPropagation(); skip(-10); }} className="p-4 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition">
                                    <SkipBack size={32} />
                                </button>

                                <button onClick={(e) => { e.stopPropagation(); togglePlay(); }} className="p-6 bg-black/40 backdrop-blur-sm text-white rounded-full hover:scale-110 transition border border-white/20">
                                    {isPlaying ? <Pause size={48} fill="currentColor" /> : <Play size={48} fill="currentColor" />}
                                </button>

                                <button onClick={(e) => { e.stopPropagation(); skip(10); }} className="p-4 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition">
                                    <SkipForward size={32} />
                                </button>
                            </div>

                            <div className="flex flex-col gap-2 pb-2 pointer-events-auto">
                                <div className="flex items-center gap-3">
                                    <span className="text-xs text-white/80 font-mono w-10 text-right">{formatTime(currentTime)}</span>
                                    <div className="flex-1 relative h-10 flex items-center">
                                        <input
                                            type="range"
                                            min="0"
                                            max="100"
                                            value={progress}
                                            onChange={handleSeek}
                                            className="w-full h-1 bg-white/30 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-red-600 [&::-webkit-slider-thumb]:rounded-full hover:[&::-webkit-slider-thumb]:scale-150 transition-all"
                                        />
                                    </div>
                                    <span className="text-xs text-white/80 font-mono w-10">{formatTime(duration)}</span>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {!isMinimized && isYouTube && (
                        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between pointer-events-none z-50">
                            <button
                                onClick={(e) => { e.stopPropagation(); minimizePlayer(); }}
                                className="p-2 bg-black/50 text-white rounded-full pointer-events-auto hover:bg-black/70 backdrop-blur-sm"
                            >
                                <ChevronDown size={24} />
                            </button>
                            <button
                                onClick={(e) => { e.stopPropagation(); closePlayer(); }}
                                className="p-2 bg-black/50 text-white rounded-full pointer-events-auto hover:bg-black/70 backdrop-blur-sm"
                            >
                                <X size={24} />
                            </button>
                        </div>
                    )}
                </div>

                {!isMinimized && (
                    <div className="bg-background flex-1 overflow-y-auto w-full">
                        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
                            <h2 className="font-bold text-lg text-foreground mb-1">{currentVideo.title}</h2>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                                <span>{currentVideo.views} views</span>
                                <span>•</span>
                                <span>{currentVideo.date}</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-lg font-bold">
                                    {currentVideo.author[0]}
                                </div>
                                <div className="font-medium text-foreground">{currentVideo.author}</div>
                                <button className="ml-auto bg-black text-white dark:bg-white dark:text-black px-4 py-2 rounded-full text-sm font-medium">
                                    Subscribe
                                </button>
                            </div>
                            {currentVideo.description && (
                                <p className="mt-4 text-sm text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                    {currentVideo.description}
                                </p>
                            )}
                        </div>
                        <RelatedVideos currentVideo={currentVideo} />
                    </div>
                )}
            </motion.div>
        </>
    );
}
