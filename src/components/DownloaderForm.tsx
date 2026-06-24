/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Link2, Clipboard, Loader2, X, AlertCircle, Sparkles } from "lucide-react";

interface DownloaderFormProps {
  onSearch: (url: string) => void;
  loading: boolean;
  error: string | null;
  onClearError: () => void;
}

export default function DownloaderForm({ onSearch, loading, error, onClearError }: DownloaderFormProps) {
  const [inputUrl, setInputUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;
    onSearch(inputUrl);
  };

  const handlePaste = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          setInputUrl(text);
          onClearError();
        }
      } else {
        // Fallback or warning if Clipboard API isn't supported in this sandbox iframe
        alert("يرجى لصق الرابط يدوياً، متصفحك لا يدعم اللصق التلقائي في وضع الحماية.");
      }
    } catch (err) {
      console.error("Failed to read clipboard:", err);
      // Fallback message
      alert("يرجى لصق الرابط يدوياً (Ctrl+V أو الضغط المطول).");
    }
  };

  const handleClear = () => {
    setInputUrl("");
    onClearError();
  };

  // Helper to check if it looks like a TikTok link
  const isValidTikTokLink = (url: string) => {
    const trimmed = url.trim();
    return trimmed.includes("tiktok.com") || trimmed.includes("douyin.com");
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4" id="downloader-form-container">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-stretch bg-zinc-900 border-4 border-white overflow-hidden shadow-[8px_8px_0px_0px_rgba(250,204,21,1)] transition-all duration-300">
          
          {/* Link Icon (Prefix) */}
          <div className="flex items-center justify-center px-4 text-zinc-400 border-l border-zinc-800">
            <Link2 className="w-5 h-5" />
          </div>

          {/* Main Input */}
          <input
            type="text"
            value={inputUrl}
            onChange={(e) => {
              setInputUrl(e.target.value);
              if (error) onClearError();
            }}
            placeholder="ضع رابط فيديو التيك توك هنا (مثال: https://vm.tiktok.com/...)"
            className="flex-1 bg-zinc-900 text-white placeholder-zinc-500 focus:outline-none text-sm md:text-base py-4 px-3 text-right font-bold"
            disabled={loading}
            id="tiktok-url-input"
          />

          {/* Quick Clear Button */}
          {inputUrl && (
            <button
              type="button"
              onClick={handleClear}
              className="px-3 text-zinc-400 hover:text-white transition-colors border-r border-l border-zinc-800"
              title="مسح"
              id="clear-input-btn"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Paste Button */}
          {!inputUrl && (
            <button
              type="button"
              onClick={handlePaste}
              className="flex items-center gap-1.5 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white transition-all text-xs font-bold border-l border-zinc-800"
              title="لصق الرابط من الحافظة"
              id="paste-link-btn"
            >
              <Clipboard className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">لصق</span>
            </button>
          )}

          {/* Submit Action Button */}
          <button
            type="submit"
            disabled={loading || !inputUrl.trim()}
            className={`flex items-center justify-center gap-2 px-8 font-black text-sm md:text-base uppercase tracking-wider transition-all duration-150 ${
              loading || !inputUrl.trim()
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                : "bg-yellow-400 text-zinc-950 hover:bg-white active:translate-y-0.5"
            }`}
            id="submit-download-btn"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-zinc-950" />
                <span>جاري...</span>
              </>
            ) : (
              <span>تحميل</span>
            )}
          </button>
        </div>
      </form>

      {/* Suggest quick test link for ease of review */}
      <div className="flex justify-center gap-2 mt-5 text-xs text-zinc-500 font-bold">
        <span>رابط تجريبي للمعاينة:</span>
        <button
          type="button"
          onClick={() => {
            setInputUrl("https://www.tiktok.com/@tiktok/video/7311122247653281066");
            onClearError();
          }}
          className="text-yellow-400 hover:underline hover:text-yellow-300 font-mono transition-colors"
        >
          رابط افتراضي
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-red-950/40 border-4 border-red-600 text-red-200 text-sm font-bold flex items-start gap-3"
          id="error-alert"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-red-400" />
          <div className="flex-1 text-right">
            <h4 className="font-black mb-1 text-red-400">عذراً، حدث خطأ أثناء جلب المقطع</h4>
            <p className="opacity-90 leading-relaxed">{error}</p>
          </div>
          <button onClick={onClearError} className="p-1 hover:bg-red-500/20 rounded-md transition-colors">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
