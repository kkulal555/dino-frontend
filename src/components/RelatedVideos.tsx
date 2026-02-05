'use client';

import React from 'react';
import { Video, videos } from '@/data/videos';
import VideoCard from './VideoCard';

interface RelatedVideosProps {
    currentVideo: Video;
}

export default function RelatedVideos({ currentVideo }: RelatedVideosProps) {
    const related = videos.filter(v => v.category === currentVideo.category && v.id !== currentVideo.id);

    return (
        <div className="p-4 bg-background">
            <h3 className="font-bold mb-4 text-foreground">Up Next</h3>
            <div className="flex flex-col gap-4">
                {related.map(video => (
                    <VideoCard key={`related-${video.id}`} video={video} />
                ))}
                {related.length === 0 && (
                    <p className="text-gray-500">No related videos found.</p>
                )}
            </div>
        </div>
    );
}
