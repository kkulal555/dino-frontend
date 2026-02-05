'use client';

import React from 'react';
import Image from 'next/image';
import { Video } from '@/data/videos';
import { Play, Download, Edit2 } from 'lucide-react';
import { usePlayer } from '@/context/PlayerContext';
import { motion } from 'framer-motion';

interface VideoCardProps {
    video: Video;
    priority?: boolean;
}

export default function VideoCard({ video, priority = false }: VideoCardProps) {
    const { playVideo } = usePlayer();

    return (
        <motion.div
            className="cursor-pointer group rounded-xl overflow-hidden bg-transparent mb-4 break-inside-avoid hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
            onClick={() => playVideo(video)}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <div className="relative w-full aspect-video">
                <Image
                    src={video.thumbnail}
                    alt={video.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={priority}
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors duration-300">
                    <div className="p-4 bg-white/20 backdrop-blur-sm rounded-full text-white transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
                        <Play size={32} fill="currentColor" className="ml-1" />
                    </div>
                </div>

                <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 rounded text-xs text-white font-medium">
                    {video.duration}
                </div>
            </div>

            <div className="p-3">
                <div className="flex gap-3 items-start">
                    <div className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0 flex items-center justify-center text-sm font-bold text-gray-600 dark:text-gray-300">
                        {video.author.replace('By ', '')[0]}
                    </div>
                    <div className="flex flex-col gap-0.5">
                        <h3 className="font-semibold text-foreground text-sm line-clamp-2 leading-tight">
                            {video.title}
                        </h3>
                        <div className="text-secondary-foreground text-xs text-gray-500 dark:text-gray-400 mt-1">
                            <div>{video.author}</div>
                            <div className="flex items-center">
                                <span>{video.views} views</span>
                                <span className="mx-1">•</span>
                                <span>{video.date}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
