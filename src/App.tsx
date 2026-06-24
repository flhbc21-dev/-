/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import DownloaderForm from "./components/DownloaderForm";
import VideoResult from "./components/VideoResult";
import HistoryList from "./components/HistoryList";
import FAQSection from "./components/FAQSection";
import { TikTokVideoData, DownloadHistoryItem } from "./types";
import { ArrowLeft, RefreshCw, Star, Share2, Globe } from "lucide-react";

export default function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoData, setVideoData] = useState<TikTokVideoData | null>(null);
  const [history, setHistory] = useState<DownloadHistoryItem[]>([]);

  // Load history on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem("tikdown_history");
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error reading history from localStorage:", e);
    }
  }, []);

  const handleSearch = async (targetUrl: string) => {
    if (!targetUrl.trim()) return;
    setLoading(true);
    setError(null);
    setVideoData(null);

    try {
      const response = await fetch("/api/download", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url: targetUrl }),
      });

      const result = await response.json();

      if (response.ok && result.success && result.data) {
        setVideoData(result.data);

        // Add to history
        const newItem: DownloadHistoryItem = {
          id: result.data.id,
          title: result.data.title || "فيديو بدون عنوان",
          authorNickname: result.data.author.nickname,
          authorUsername: result.data.author.unique_id,
          authorAvatar: result.data.author.avatar,
          cover: result.data.cover,
          playUrl: result.data.play,
          downloadedAt: new Date().toISOString(),
        };

        setHistory((prev) => {
          const filtered = prev.filter((item) => item.id !== newItem.id);
          const updated = [newItem, ...filtered].slice(0, 12); // Limit to last 12 items
          localStorage.setItem("tikdown_history", JSON.stringify(updated));
          return updated;
        });
      } else {
        setError(result.error || "فشل جلب تفاصيل الفيديو. تأكد من أن المقطع عام وليس خاصاً أو محذوفاً.");
      }
    } catch (err: any) {
      console.error("Fetch error:", err);
      setError("تعذر الاتصال بالخادم. يرجى التحقق من اتصالك بالإنترنت والمحاولة مجدداً.");
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveHistoryItem = (id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem("tikdown_history", JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearHistory = () => {
    if (confirm("هل أنت متأكد من رغبتك في مسح سجل التحميلات بالكامل؟")) {
      setHistory([]);
      localStorage.removeItem("tikdown_history");
    }
  };

  const handleSelectHistoryUrl = (url: string) => {
    handleSearch(url);
    // Smooth scroll to form or page top
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-between selection:bg-yellow-400 selection:text-zinc-950 font-sans">
      
      {/* Main Content Area */}
      <main className="flex-1 relative z-10 py-10">
        
        {/* Header */}
        <Header />

        {/* Input Form */}
        <div className="mt-8">
          <DownloaderForm
            onSearch={handleSearch}
            loading={loading}
            error={error}
            onClearError={() => setError(null)}
          />
        </div>

        {/* Video Parse Results */}
        {videoData && (
          <div className="px-4">
            <VideoResult videoData={videoData} />
          </div>
        )}

        {/* Download History list */}
        <HistoryList
          history={history}
          onRemoveItem={handleRemoveHistoryItem}
          onClearAll={handleClearHistory}
          onSelectUrl={handleSelectHistoryUrl}
        />

        {/* Informational FAQ and features */}
        <FAQSection />

      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t-4 border-white bg-zinc-900 py-10 text-center px-4" id="app-footer">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-400 text-xs font-bold">
          
          <div className="flex items-center gap-1.5">
            <span>حقوق النشر محفوظة © {new Date().getFullYear()}</span>
            <span className="font-black text-yellow-400">TIKDOWN</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[11px] text-zinc-300">
              <Globe className="w-4 h-4 text-yellow-400" />
              <span>متاح باللغة العربية بالكامل</span>
            </span>
            <span className="text-zinc-700">|</span>
            <span className="text-zinc-400">تطبيق ويب فائق السرعة وخفيف الوزن</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
