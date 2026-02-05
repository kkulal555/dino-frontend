'use client';

import { useState } from 'react';
import { videos, categories } from "@/data/videos";
import VideoCard from "@/components/VideoCard";
import { Search, Menu, Filter } from "lucide-react";
import { clsx } from "clsx";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredVideos = selectedCategory === 'All'
    ? videos
    : videos.filter(v => v.category === selectedCategory);

  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 px-6 py-4 flex items-center justify-between transition-all duration-300">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-linear-to-tr from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300 group-hover:scale-105">
            <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-10 border-l-white border-b-[6px] border-b-transparent ml-1"></div>
          </div>
          <h1 className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-linear-to-r from-gray-900 via-indigo-800 to-gray-900 dark:from-white dark:via-indigo-200 dark:to-white">
            dinoplayer
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative">
            <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-black"></div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" /></svg>
          </button>
          <div className="w-9 h-9 bg-linear-to-br from-pink-500 to-orange-400 rounded-full p-0.5 cursor-pointer hover:scale-105 transition-transform">
            <div className="w-full h-full bg-white dark:bg-black rounded-full p-0.5">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full rounded-full bg-gray-100 dark:bg-gray-800" />
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-4 flex gap-3 overflow-x-auto scrollbar-hide">
        <button
          onClick={() => setSelectedCategory('All')}
          className={clsx(
            "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border flex items-center gap-2",
            selectedCategory === 'All'
              ? "bg-black text-white dark:bg-white dark:text-black border-transparent scale-105 shadow-md"
              : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-transparent hover:bg-gray-200 dark:hover:bg-gray-700"
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setSelectedCategory(cat.name)}
            className={clsx(
              "whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border flex items-center gap-2",
              selectedCategory === cat.name
                ? "bg-black text-white dark:bg-white dark:text-black border-transparent scale-105 shadow-md"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-transparent hover:bg-gray-200 dark:hover:bg-gray-700"
            )}
          >
            <img src={cat.iconUrl} alt="" className="w-5 h-5 object-contain" />
            {cat.name}
          </button>
        ))}
      </div>

      <div className="px-6 pb-24">
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
        >
          <AnimatePresence mode='popLayout'>
            {filteredVideos.map((video, idx) => (
              <motion.div
                key={video.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <VideoCard video={video} priority={idx < 4} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  );
}
