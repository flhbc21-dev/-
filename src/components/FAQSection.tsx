/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck, Zap, Download } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "كيف يمكنني تحميل فيديوهات تيك توك بدون العلامة المائية؟",
      answer: "العملية بسيطة جداً! 1) قم بنسخ رابط الفيديو من تطبيق تيك توك. 2) الصق الرابط في صندوق الإدخال بالأعلى. 3) اضغط على زر 'تحميل'. 4) بعد ثوانٍ قليلة، ستظهر لك خيارات التحميل، اختر 'تحميل بدون علامة مائية' وسيتم حفظ الملف مباشرة على جهازك."
    },
    {
      question: "هل هذا الموقع مجاني بالكامل؟ وهل هناك حد أقصى للتحميلات؟",
      answer: "نعم، تيك داون مجاني 100% ولا يتطلب أي تسجيل أو اشتراك. يمكنك تحميل عدد غير محدود من مقاطع الفيديو والصوتيات وبدون أي رسوم خفية وبسرعة فائقة."
    },
    {
      question: "هل يعمل المحمل على هواتف آيفون (iOS) وأندرويد؟",
      answer: "نعم، يعمل الموقع بشكل ممتاز على جميع المتصفحات والأجهزة بما فيها هواتف آيفون، آيباد، أجهزة أندرويد، والكمبيوتر المكتبي (ماك وويندوز). على الآيفون نقترح استخدام متصفح Safari حيث يدعم تحميل الملفات بشكل مباشر وحفظها في تطبيق 'الملفات'."
    },
    {
      question: "أين يتم حفظ مقاطع الفيديو بعد تحميلها؟",
      answer: "عادة ما يتم حفظ مقاطع الفيديو في مجلد 'تنزيلات' (Downloads) الافتراضي بجهازك أو في الموقع المخصص للتنزيل داخل إعدادات متصفحك."
    },
    {
      question: "هل يقوم الموقع بحفظ نسخة من الفيديوهات أو بيانات المستخدم؟",
      answer: "نحن نهتم بخصوصيتك تماماً. تيك داون لا يقوم بحفظ أي مقاطع فيديو على خوادمه، ولا نحتفظ بنسخ من الفيديوهات المحملة. يتم حفظ سجل التحميلات محلياً في متصفحك الخاص فقط (LocalStorage) لراحتك، ولا يستطيع أي شخص آخر الاطلاع عليه."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-16 px-4 mb-20" id="faq-section-container">
      {/* Visual Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16" id="features-row">
        <div className="bg-zinc-900 border-2 border-white p-6 rounded-none text-center flex flex-col items-center shadow-[4px_4px_0px_0px_rgba(250,204,21,1)]">
          <div className="p-3 bg-yellow-400 text-zinc-950 border-2 border-white mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h4 className="font-black text-white text-sm md:text-base mb-1.5">آمن ومحمي</h4>
          <p className="text-xs text-zinc-400 font-bold leading-relaxed">
            نحترم خصوصيتك بالكامل. لا نقوم بتخزين أي بيانات أو مقاطع على خوادمنا.
          </p>
        </div>

        <div className="bg-zinc-900 border-2 border-white p-6 rounded-none text-center flex flex-col items-center shadow-[4px_4px_0px_0px_rgba(250,204,21,1)]">
          <div className="p-3 bg-yellow-400 text-zinc-950 border-2 border-white mb-4">
            <Zap className="w-6 h-6" />
          </div>
          <h4 className="font-black text-white text-sm md:text-base mb-1.5">سرعة فائقة</h4>
          <p className="text-xs text-zinc-400 font-bold leading-relaxed">
            تتم عملية تحليل الروابط وتجهيز روابط التحميل المباشر خلال ثوانٍ معدودة.
          </p>
        </div>

        <div className="bg-zinc-900 border-2 border-white p-6 rounded-none text-center flex flex-col items-center shadow-[4px_4px_0px_0px_rgba(250,204,21,1)]">
          <div className="p-3 bg-yellow-400 text-zinc-950 border-2 border-white mb-4">
            <Download className="w-6 h-6" />
          </div>
          <h4 className="font-black text-white text-sm md:text-base mb-1.5">تحميل مباشر</h4>
          <p className="text-xs text-zinc-400 font-bold leading-relaxed">
            الروابط تدعم التحميل المباشر كملف مرفق، لتجنب تشغيل المقطع في نافذة جديدة.
          </p>
        </div>
      </div>

      {/* FAQs */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center p-3 bg-yellow-400 text-zinc-950 border-2 border-white mb-4 font-black">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h3 className="text-3xl md:text-4xl font-black text-white mb-2 uppercase tracking-tight">الأسئلة الشائعة (FAQ)</h3>
        <p className="text-zinc-400 text-xs md:text-sm font-bold">كل ما تود معرفته عن طريقة عمل تيك داون وكيفية التحميل</p>
      </div>

      <div className="space-y-4" id="faq-accordion">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className="bg-zinc-900 border-2 border-white rounded-none overflow-hidden transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)]"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-right hover:bg-zinc-800/50 transition-colors"
                id={`faq-btn-${index}`}
              >
                <span className="font-black text-white text-sm md:text-base">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-yellow-400 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  isOpen ? "max-h-[300px] border-t-2 border-white" : "max-h-0"
                }`}
              >
                <p className="px-5 py-4 text-xs md:text-sm text-zinc-300 leading-relaxed font-bold bg-black/40">
                  {faq.answer}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
