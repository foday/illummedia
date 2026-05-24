import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, RotateCw, Volume2, VolumeX, ArrowRight, Video, Layers, ChevronRight, BookOpen } from "lucide-react";
import { RemotionVideo } from "../types.ts";

interface RemotionVideoPlayerProps {
  videos: RemotionVideo[];
}

export default function RemotionVideoPlayer({ videos }: RemotionVideoPlayerProps) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [showGlossary, setShowGlossary] = useState(false);
  
  const activeVideo = videos[activeVideoIndex];
  const totalSlides = activeVideo.slides.length;
  const slideDurationMs = 5000; // 5 seconds per slide
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  // Restart video playback states when active video changes
  useEffect(() => {
    setIsPlaying(false);
    setActiveSlideIndex(0);
    setProgress(0);
    if (timerRef.current) clearInterval(timerRef.current);
    if (progressRef.current) clearInterval(progressRef.current);
  }, [activeVideoIndex]);

  // Main playback loop
  useEffect(() => {
    if (isPlaying) {
      // Start slide transition timer
      timerRef.current = setInterval(() => {
        setActiveSlideIndex((prev) => {
          if (prev >= totalSlides - 1) {
            // End of video reached: stop playing
            setIsPlaying(false);
            setProgress(100);
            return prev;
          }
          return prev + 1;
        });
      }, slideDurationMs);

      // Start fine progress-bar update timer
      const tickRate = 50;
      
      progressRef.current = setInterval(() => {
        setProgress((prev) => {
          const stepSize = (100 / totalSlides) / (slideDurationMs / tickRate);
          const computed = prev + stepSize;
          
          if (computed >= 100) {
            return 100;
          }
          return computed;
        });
      }, tickRate);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isPlaying, activeSlideIndex, totalSlides]);

  // Handle playing state switch
  const handlePlayToggle = () => {
    if (progress >= 100) {
      // Re-play from start
      setProgress(0);
      setActiveSlideIndex(0);
    }
    setIsPlaying(!isPlaying);
  };

  // Jump to specific slide (chapter click)
  const handleChapterClick = (index: number) => {
    setActiveSlideIndex(index);
    const targetProgress = (index / totalSlides) * 100;
    setProgress(targetProgress);
    setIsPlaying(true);
  };

  const activeSlide = activeVideo.slides[activeSlideIndex];

  return (
    <div className="w-full bg-slate-900 rounded-3xl p-6 sm:p-8 border border-amber-200/20 shadow-xl" id="remotion-video-player-container">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Playlist Selection & Video Info */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-amber-400/10 text-amber-300 border border-amber-400/20 mb-4 bg-slate-950">
              <Video className="w-3.5 h-3.5" /> REMOTION GENERATED CLIP
            </div>
            <h4 className="text-2xl font-black text-white tracking-tight leading-8 tracking-wide">
              AI SEO Masterclass
            </h4>
            <p className="text-sm text-slate-400 mt-2 text-left">
              Our dynamic visual templates render custom visual briefings. Choose a tutorial below to stream:
            </p>

            {/* Video List Selector */}
            <div className="space-y-3 mt-6">
              {videos.map((vid, idx) => (
                <button
                  key={vid.id}
                  onClick={() => setActiveVideoIndex(idx)}
                  className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    activeVideoIndex === idx
                      ? "bg-amber-400/10 border-amber-400/40 text-amber-300"
                      : "bg-slate-800/40 border-slate-750 text-slate-300 hover:bg-slate-800/70"
                  }`}
                  id={`video-select-${idx}`}
                >
                  <div className="flex-1 pr-3">
                    <span className="block text-xs font-mono text-slate-400 mb-1 block">MODULE {idx + 1} • {vid.duration} MINS</span>
                    <span className="font-bold block tracking-tight line-clamp-1 block">{vid.title}</span>
                  </div>
                  <ChevronRight className={`w-5 h-5 shrink-0 transition-transform ${
                    activeVideoIndex === idx ? "text-amber-300 translate-x-1" : "text-slate-500 group-hover:text-slate-300"
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Quick Glossary Help Toggle */}
          <div className="border-t border-slate-800 pt-4">
            <button
              onClick={() => setShowGlossary(!showGlossary)}
              className="text-xs font-semibold text-slate-400 hover:text-amber-300 flex items-center gap-2 cursor-pointer transition-colors"
              id="glossary-toggle"
            >
              <BookOpen className="w-4 h-4 text-amber-400" />
              {showGlossary ? "Hide Jargon Guide" : "Show AI Search Glossary"}
            </button>
            
            <AnimatePresence>
              {showGlossary && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 bg-slate-950/80 rounded-lg p-3 text-xs text-slate-400 border border-slate-800/50 space-y-2.5 overflow-hidden text-left"
                >
                  <div>
                    <span className="font-bold text-slate-200 block">RAG (Retrieval-Augmented Gen)</span>: The act of an AI model fetching database docs to answer live user prompts with quotes.
                  </div>
                  <div>
                    <span className="font-bold text-slate-200 block">Knowledge Graph</span>: The relational structure mapping semantic associations.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Render Monitor Stage */}
        <div className="lg:col-span-8 flex flex-col">
          
          <div className="relative aspect-video w-full rounded-2xl bg-black border border-slate-850 overflow-hidden flex flex-col justify-between p-6 shadow-inner" id="video-render-monitor">
            
            {/* Top Bar Overlay */}
            <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 z-10 w-full">
              <span>ILLUMMEDIA GENERATION HOST • v2.4</span>
              <span className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isPlaying ? "bg-amber-400 animate-pulse" : "bg-red-500"}`} />
                {isPlaying ? "RENDERING CORE..." : "PAUSED"}
              </span>
            </div>

            {/* Video Interactive Canvas Content */}
            <div className="flex-1 flex items-center justify-center my-4 overflow-hidden relative" id="stage-graphics">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeVideoIndex}-${activeSlideIndex}`}
                  initial={{ opacity: 0, scale: 0.98, x: 10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.98, x: -10 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="w-full h-full flex flex-col justify-center items-center text-center space-y-4 px-4 sm:px-8 absolute inset-0"
                >
                  {/* Dynamic Abstract Interactive Graphic relative to slide themes */}
                  <div className="h-16 flex items-center justify-center">
                    {activeSlide.visualCode === "traditional" && (
                      <div className="flex gap-1 items-end h-10 w-32 border-b border-slate-700 pb-1">
                        <div className="w-1/3 bg-blue-600/50 h-4 rounded-t-sm" />
                        <div className="w-1/3 bg-blue-600 h-8 rounded-t-sm animate-pulse" />
                        <div className="w-1/3 bg-blue-600/35 h-3 rounded-t-sm" />
                      </div>
                    )}
                    {activeSlide.visualCode === "generative" && (
                      <div className="relative">
                        <div className="w-12 h-12 bg-amber-400/20 rounded-full flex items-center justify-center border border-amber-400/50 animate-ping absolute inset-0" />
                        <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center border border-indigo-500/30 text-indigo-300 font-bold font-mono text-xs z-10 relative">
                          AI
                        </div>
                      </div>
                    )}
                    {activeSlide.visualCode === "geo" && (
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-md bg-amber-400/20 border border-amber-400 text-amber-300 text-xs font-bold flex items-center justify-center">G</div>
                        <span className="text-xl text-slate-400 font-light">+</span>
                        <div className="w-20 py-1.5 px-2 rounded-lg bg-indigo-950 border border-indigo-500/30 flex items-center gap-1.5">
                          <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                          <span className="text-[9px] font-mono font-bold text-indigo-300">CITABLE</span>
                        </div>
                      </div>
                    )}
                    {activeSlide.visualCode === "prompt" && (
                      <div className="px-3 py-1.5 rounded-lg border border-indigo-500/40 bg-indigo-950/60 font-mono text-xs text-indigo-300 max-w-[200px] truncate animate-pulse">
                        &gt;_ &quot;Seattle SEO advice?&quot;
                      </div>
                    )}
                    {activeSlide.visualCode === "retrieval" && (
                      <div className="relative flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] text-slate-400 font-mono">1</div>
                        <div className="w-10 h-0.5 bg-dashed bg-indigo-500/40 animate-pulse" />
                        <div className="w-12 h-12 rounded-full bg-amber-400/10 border border-amber-400 flex items-center justify-center text-xs text-amber-300 font-bold">&#10003;</div>
                      </div>
                    )}
                    {activeSlide.visualCode === "generation" && (
                      <div className="border border-emerald-500/30 rounded-lg p-2 bg-emerald-950/30 flex flex-col items-center gap-1 scale-105 transition-transform duration-350 bg-slate-950">
                        <span className="text-[10px] font-bold text-emerald-400 font-mono block">CITATION GAINED!</span>
                        <span className="text-[9px] text-slate-400 italic font-mono block">&quot;Illummedia details...[1]&quot;</span>
                      </div>
                    )}
                  </div>

                  {/* Slide Content */}
                  <div>
                    <h5 className="text-[17px] font-extrabold text-white tracking-tight block">
                      {activeSlide.title}
                    </h5>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto mt-2 leading-relaxed block">
                      {activeSlide.text}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Overlay controls for chapters & video progression */}
            <div className="z-10 w-full space-y-4">
              
              {/* Timeline chapters */}
              <div className="grid grid-cols-3 gap-2">
                {activeVideo.slides.map((slide, sIdx) => {
                  const isCurrent = activeSlideIndex === sIdx;
                  return (
                    <button
                      key={sIdx}
                      onClick={() => handleChapterClick(sIdx)}
                      className="text-left group cursor-pointer block"
                    >
                      {/* Interactive block */}
                      <div className="space-y-1 block">
                        <div className={`h-1.5 w-full rounded-full transition-all duration-350 ${
                          isCurrent 
                            ? "bg-amber-400 drop-shadow-[0_0_4px_rgba(251,191,36,0.6)]" 
                            : sIdx < activeSlideIndex 
                              ? "bg-amber-600/45" 
                              : "bg-slate-800"
                        }`} />
                        <span className={`hidden sm:block text-[10px] font-medium truncate text-left block ${
                          isCurrent ? "text-amber-300 font-semibold" : "text-slate-500 hover:text-slate-400"
                        }`}>
                          SCENE {sIdx + 1}: {slide.title.slice(0, 16)}...
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Central Controller Deck */}
              <div className="flex items-center justify-between border-t border-slate-850 pt-3">
                <div className="flex items-center gap-4">
                  {/* Play / Pause button */}
                  <button
                    onClick={handlePlayToggle}
                    className="p-2.5 rounded-full bg-white text-slate-900 hover:bg-amber-400 cursor-pointer hover:scale-105 active:scale-95 transition-all text-xs font-bold"
                    id="video-play-btn"
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                  </button>

                  <button
                    onClick={() => {
                      setProgress(0);
                      setActiveSlideIndex(0);
                      setIsPlaying(true);
                    }}
                    className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                    aria-label="Restart video playback"
                    id="video-restart-btn"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Simulated Seek-bar timer metadata */}
                <span className="text-[11px] font-mono text-slate-500">
                  {getProgressTime(progress, activeVideo.duration)} / {activeVideo.duration}
                </span>

                {/* Volume switch */}
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  id="video-volume-btn"
                >
                  {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>

            </div>

          </div>

          {/* Underplay subtitle narration */}
          <div className="bg-slate-800/20 border-x border-b border-slate-850 px-6 py-3.5 rounded-b-2xl text-xs text-slate-400 flex items-start gap-2.5 text-left bg-slate-900 border-x border-slate-800">
            <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-750 font-mono text-[9px] font-bold text-amber-300 select-none shrink-0 block">CHAPTER NOTES</span>
            <span className="leading-relaxed block">
              <span className="font-semibold text-slate-200">Current visual target: </span>
              {activeSlide.highlight} • Remotion uses declarative, highly scannable layouts that AI crawlers classify as structured reference documentation.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
}

// Helper calculation to return simulated video timers
function getProgressTime(prog: number, durStr: string) {
  const parts = durStr.split(":");
  const totalSeconds = parseInt(parts[0]) * 60 + parseInt(parts[1]);
  const currentSeconds = Math.floor((prog / 100) * totalSeconds);
  
  const m = Math.floor(currentSeconds / 60);
  const s = currentSeconds % 60;
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}
