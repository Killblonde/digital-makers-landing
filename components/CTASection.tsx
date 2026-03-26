"use client";

import AnimatedSection from "./AnimatedSection";

export default function CTASection({
  title,
  subtitle,
  buttonText,
}: {
  title: string;
  subtitle: string;
  buttonText: string;
}) {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative rounded-3xl p-12 md:p-16 text-center overflow-hidden bg-white/5 border border-white/10 backdrop-blur-xl">
          {/* Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-500/10 blur-[100px]" />

          <h2 className="relative text-3xl md:text-4xl font-bold">
            {title}
          </h2>
          <p className="relative mt-4 text-[#A0A0B8] max-w-xl mx-auto">
            {subtitle}
          </p>
          <a
            href="https://t.me/digitalmakers_pay_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-block px-8 py-3.5 text-base font-medium rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:brightness-110 transition-all shadow-[0_0_40px_rgba(108,60,225,0.3)]"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
