/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Download, Trash2, Clock, Video, User } from "lucide-react";
import { DownloadHistoryItem } from "../types";

interface HistoryListProps {
  history: DownloadHistoryItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onSelectUrl: (url: string) => void;
}

export default function HistoryList({ history, onRemoveItem, onClearAll, onSelectUrl }: HistoryListProps) {
  if (history.length === 0) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mt-16 px-4" id="history-section">
      <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-white">
        <button
          onClick={onClearAll}
          className="text-xs text-red-500 hover:text-red-400 transition-colors font-black uppercase tracking-wider border border-red-500/30 px-2.5 py-1 bg-red-950/20"
          id="clear-all-history-btn"
        >
          مسح السجل بالكامل
        </button>
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-yellow-400" />
          <h3 className="font-black text-white text-base md:text-lg">سجل التحميلات الأخيرة</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6" id="history-items-grid">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-start gap-3 bg-zinc-900 border-2 border-white p-3.5 rounded-none transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(250,204,21,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none group relative overflow-hidden"
          >
            {/* Thumbnail preview */}
            <div className="relative w-16 aspect-[9/16] rounded-none overflow-hidden bg-black shrink-0 border border-white/60">
              <img
                src={item.cover}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Video className="w-3.5 h-3.5 text-white/85" />
              </div>
            </div>

            {/* Meta */}
            <div className="flex-1 min-w-0 flex flex-col justify-between h-[96px] text-right">
              <div>
                <p className="text-xs text-white font-bold line-clamp-2 leading-relaxed mb-1">
                  {item.title || "فيديو بدون عنوان"}
                </p>
                <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 font-bold">
                  <User className="w-3 h-3 text-zinc-500 shrink-0" />
                  <span className="truncate">@{item.authorUsername}</span>
                </div>
              </div>

              {/* Actions row */}
              <div className="flex items-center justify-between pt-1">
                {/* Trash Icon */}
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="p-1.5 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-none transition-all border border-transparent hover:border-red-500/30"
                  title="حذف من السجل"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>

                {/* Download and redownload triggers */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onSelectUrl(`https://www.tiktok.com/@${item.authorUsername}/video/${item.id}`)}
                    className="text-[10px] text-yellow-400 hover:underline font-black"
                  >
                    عرض التفاصيل
                  </button>
                  <a
                    href={`/api/proxy-video?url=${encodeURIComponent(item.playUrl)}&filename=tikdown_${item.id}_redownload.mp4`}
                    className="p-1.5 bg-yellow-400 text-zinc-950 hover:bg-white transition-all border border-white"
                    title="تحميل مباشر مجدداً"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}
