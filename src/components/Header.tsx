/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="relative w-full max-w-4xl mx-auto pt-10 pb-6 text-center px-4 overflow-hidden" id="app-header">
      {/* Top logo & navbar row */}
      <div className="flex justify-between items-center mb-10 max-w-3xl mx-auto">
        <div className="text-2xl md:text-3xl font-black tracking-tighter text-white">
          TIK<span className="text-yellow-400">DOWN</span>
        </div>
        <nav className="flex gap-4 md:gap-6 text-xs uppercase tracking-widest font-bold text-zinc-400">
          <a href="#app-header" className="hover:text-yellow-400 transition-colors">الرئيسية</a>
          <a href="#history-section" className="hover:text-yellow-400 transition-colors">السجل</a>
          <a href="#faq-section-container" className="hover:text-yellow-400 transition-colors">الأسئلة الشائعة</a>
        </nav>
      </div>

      <div className="flex flex-col items-center">
        {/* Yellow Mini Badge */}
        <div className="mb-6 px-4 py-1.5 bg-yellow-400 text-zinc-950 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] rounded-sm shadow-[3px_3px_0px_0px_rgba(255,255,255,1)]">
          أداة تحميل سريعة ومجانية %100
        </div>

        {/* Huge Bold Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[0.95] font-black tracking-tighter mb-6 uppercase text-white">
          تحميل تيك توك
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-zinc-100 via-zinc-200 to-yellow-400">
            بدون علامة مائية
          </span>
        </h1>
        
        {/* Supporting description */}
        <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-4">
          احصل على مقاطع الفيديو المفضلة لديك بدقة عالية وبسرعة فائقة. ضع الرابط بالأسفل وسنتولى الباقي في ثانية واحدة!
        </p>
      </div>
    </header>
  );
}
