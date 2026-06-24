/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Download, 
  Music, 
  User, 
  Heart, 
  MessageCircle, 
  Share2, 
  Eye, 
  Image as ImageIcon,
  Play,
  Volume2,
  ExternalLink
} from "lucide-react";
import { TikTokVideoData } from "../types";

interface VideoResultProps {
  videoData: TikTokVideoData;
}

export default function VideoResult({ videoData }: VideoResultProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Formatting large statistics numbers (e.g. 10.5K, 1.2M)
  const formatStat = (num: number) => {
    if (!num) return "0";
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  // Human-readable file size calculator
  const formatSize = (bytes: number) => {
    if (!bytes) return "مجهول";
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(2) + " MB";
  };

  // Proxied download URLs
  const noWatermarkDownloadUrl = `/api/proxy-video?url=${encodeURIComponent(videoData.play)}&filename=tikdown_${videoData.id}_no_wm.mp4`;
  const watermarkedDownloadUrl = `/api/proxy-video?url=${encodeURIComponent(videoData.wmplay)}&filename=tikdown_${videoData.id}_wm.mp4`;
  const musicDownloadUrl = `/api/proxy-audio?url=${encodeURIComponent(videoData.music)}&filename=tikdown_${videoData.id}_audio.mp3`;
  const coverDownloadUrl = `/api/proxy-video?url=${encodeURIComponent(videoData.cover)}&filename=tikdown_${videoData.id}_cover.jpg`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full max-w-4xl mx-auto mt-12 bg-zinc-950 border-4 border-white rounded-none overflow-hidden shadow-[12px_12px_0px_0px_rgba(250,204,21,1)] px-4 py-6 md:p-8"
      id="video-result-card"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Video Preview Player or Cover */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-full aspect-[9/16] max-w-[280px] bg-black rounded-none overflow-hidden shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] border-2 border-white group">
            {isPlaying ? (
              <video
                src={videoData.play}
                controls
                autoPlay
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <>
                <img
                  src={videoData.cover}
                  alt={videoData.title || "TikTok Cover"}
                  className="w-full h-full object-cover brightness-95 group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center transition-opacity">
                  <button
                    onClick={() => setIsPlaying(true)}
                    className="p-4 bg-yellow-400 hover:bg-white text-zinc-950 rounded-none border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:scale-105 active:scale-95 transition-all duration-200"
                    title="تشغيل الفيديو المعاينة"
                    id="play-video-preview-btn"
                  >
                    <Play className="w-8 h-8 fill-current translate-x-[-2px] rtl:translate-x-[2px]" />
                  </button>
                  <span className="text-xs text-zinc-950 mt-4 font-black px-3 py-1 bg-yellow-400 border border-white uppercase tracking-wider">
                    تشغيل المعاينة
                  </span>
                </div>
              </>
            )}
            
            {/* Aspect ratio label */}
            <span className="absolute top-3 right-3 text-[10px] bg-zinc-950 text-white px-2.5 py-1 rounded-none font-bold font-mono border border-white">
              {videoData.duration ? `${Math.floor(videoData.duration)} ثانية` : "فيديو"}
            </span>
          </div>
        </div>

        {/* Right Side: Metadata and Download Buttons */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6 text-right">
          
          {/* Author Details and Title */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src={videoData.author.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&h=80&q=80"}
                alt={videoData.author.nickname}
                className="w-12 h-12 rounded-none border-2 border-white object-cover shadow-[3px_3px_0px_0px_rgba(250,204,21,1)]"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-black text-white text-xl leading-tight flex items-center gap-1.5">
                  {videoData.author.nickname}
                </h3>
                <p className="text-xs text-zinc-400 font-mono font-bold" dir="ltr">
                  @{videoData.author.unique_id}
                </p>
              </div>
            </div>

            <p className="text-white text-base md:text-lg leading-relaxed break-words font-black mb-4">
              {videoData.title || "فيديو بدون عنوان"}
            </p>

            {/* Tags / Details */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="text-xs px-2.5 py-1 bg-zinc-900 rounded-none text-white font-bold font-mono border border-zinc-800">
                حجم الملف: {formatSize(videoData.size)}
              </span>
              <span className="text-xs px-2.5 py-1 bg-zinc-900 rounded-none text-white font-bold font-mono border border-zinc-800">
                المعرف: {videoData.id}
              </span>
            </div>
          </div>

          {/* Engagement Statistics */}
          <div className="grid grid-cols-4 gap-3 py-4 border-y-2 border-white" id="video-stats-grid">
            <div className="flex flex-col items-center bg-zinc-900/50 p-2 rounded-none border border-zinc-800">
              <Heart className="w-4 h-4 text-pink-500 mb-1" />
              <span className="text-xs font-mono font-black text-white">{formatStat(videoData.digg_count)}</span>
              <span className="text-[10px] font-bold text-zinc-400 mt-0.5">إعجاب</span>
            </div>
            <div className="flex flex-col items-center bg-zinc-900/50 p-2 rounded-none border border-zinc-800">
              <MessageCircle className="w-4 h-4 text-sky-400 mb-1" />
              <span className="text-xs font-mono font-black text-white">{formatStat(videoData.comment_count)}</span>
              <span className="text-[10px] font-bold text-zinc-400 mt-0.5">تعليق</span>
            </div>
            <div className="flex flex-col items-center bg-zinc-900/50 p-2 rounded-none border border-zinc-800">
              <Share2 className="w-4 h-4 text-emerald-400 mb-1" />
              <span className="text-xs font-mono font-black text-white">{formatStat(videoData.share_count)}</span>
              <span className="text-[10px] font-bold text-zinc-400 mt-0.5">مشاركة</span>
            </div>
            <div className="flex flex-col items-center bg-zinc-900/50 p-2 rounded-none border border-zinc-800">
              <Eye className="w-4 h-4 text-yellow-400 mb-1" />
              <span className="text-xs font-mono font-black text-white">{formatStat(videoData.play_count)}</span>
              <span className="text-[10px] font-bold text-zinc-400 mt-0.5">مشاهدة</span>
            </div>
          </div>

          {/* Download CTAs Section */}
          <div className="space-y-4 pt-2">
            <h4 className="text-xs font-black text-yellow-400 tracking-widest uppercase mb-2">خيارات التحميل المتاحة:</h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Primary Download: Video No Watermark */}
              <a
                href={noWatermarkDownloadUrl}
                className="flex items-center justify-center gap-2.5 px-4 py-4 bg-yellow-400 hover:bg-white text-zinc-950 font-black text-sm rounded-none border-2 border-white shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                id="download-no-wm-link"
              >
                <Download className="w-5 h-5 text-zinc-950" />
                <span>تحميل الفيديو (بدون علامة مائية)</span>
              </a>

              {/* Alternative Download: Audio MP3 */}
              <a
                href={musicDownloadUrl}
                className="flex items-center justify-center gap-2.5 px-4 py-4 bg-zinc-900 hover:bg-zinc-800 border-2 border-white text-white font-black text-sm rounded-none shadow-[4px_4px_0px_0px_rgba(250,204,21,1)] transition-all active:translate-x-0.5 active:translate-y-0.5 active:shadow-none"
                id="download-mp3-link"
              >
                <Music className="w-5 h-5 text-yellow-400" />
                <span>تحميل الصوت (MP3)</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Additional Download: Video with watermark */}
              <a
                href={watermarkedDownloadUrl}
                className="flex items-center justify-center gap-2.5 px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-bold rounded-none transition-all"
                id="download-with-wm-link"
              >
                <Download className="w-4 h-4 opacity-70" />
                <span>تحميل الفيديو بالعلامة المائية</span>
              </a>

              {/* Additional Download: Cover image */}
              <a
                href={coverDownloadUrl}
                className="flex items-center justify-center gap-2.5 px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-bold rounded-none transition-all"
                id="download-cover-link"
              >
                <ImageIcon className="w-4 h-4 opacity-70 text-yellow-400" />
                <span>تحميل صورة الغلاف (JPG)</span>
              </a>
            </div>
            
            {/* Music Info Indicator */}
            {videoData.music_info && (
              <div className="flex items-center justify-between p-3.5 bg-zinc-900 rounded-none border border-zinc-800 mt-4 text-xs">
                <div className="flex items-center gap-2.5">
                  <Volume2 className="w-4 h-4 text-yellow-400" />
                  <span className="truncate max-w-[200px] font-bold text-white">
                    {videoData.music_info.title} - {videoData.music_info.author}
                  </span>
                </div>
                <span className="font-mono font-bold text-yellow-400">MP3</span>
              </div>
            )}
          </div>

        </div>

      </div>
    </motion.div>
  );
}
