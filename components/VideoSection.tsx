"use client";

import AnimatedSection from "./AnimatedSection";

export default function VideoSection() {
  return (
    <AnimatedSection className="py-24" id="intro-video">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Посмотри, прежде чем решить
        </h2>
        <p className="mt-4 text-center text-[#A0A0B8]">
          Бесплатный вводный урок — чтобы ты понял формат и решил, подходит ли
          тебе
        </p>

        <div className="mt-12 relative rounded-2xl overflow-hidden bg-white/5 border border-white/10">
          <iframe
            src="https://vk.com/video_ext.php?oid=667255&id=456240333"
            width="100%"
            height="500"
            frameBorder="0"
            allowFullScreen
            className="block w-full aspect-video"
          />
        </div>

        <div className="mt-8 text-center">
          <a
            href="https://t.me/digitalmakers_pay_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 text-base font-medium rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:brightness-110 transition-all shadow-[0_0_40px_rgba(108,60,225,0.3)]"
          >
            Хочу весь курс — вступить в клуб &rarr;
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
