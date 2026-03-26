"use client";

import Image from "next/image";
import { Send, Youtube } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function AuthorSection({ compact = false }: { compact?: boolean }) {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        {!compact && (
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Кто ведёт клуб
          </h2>
        )}

        <div
          className={`flex flex-col ${
            compact ? "md:flex-row items-center gap-8" : "md:flex-row items-center gap-12"
          }`}
        >
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-2xl bg-purple-500/20 blur-[40px]" />
            <Image
              src="/images/roman_sukhov.jpg"
              alt="Роман Сухов"
              width={compact ? 200 : 300}
              height={compact ? 200 : 300}
              className="relative rounded-2xl object-cover"
            />
          </div>

          <div>
            {!compact && (
              <h3 className="text-2xl font-bold mb-4">Роман Сухов</h3>
            )}
            {compact && (
              <h3 className="text-xl font-bold mb-3">Роман Сухов</h3>
            )}
            <p className="text-[#A0A0B8] leading-relaxed">
              {compact
                ? "AI-интегратор, автоматизатор, автор Telegram-канала @sukhov_live. Создал десятки AI-проектов для бизнеса. Веду этот курс, потому что Claude Code — лучший инструмент для входа в разработку, который я видел."
                : "AI-интегратор и автоматизатор с многолетним опытом. Построил десятки автоматизаций для бизнеса: от банков до онлайн-школ. Веду Telegram-канал @sukhov_live и YouTube-канал @Sukhov_live, где делюсь практическим опытом в AI и автоматизациях. Digital Makers — это не просто курсы, это сообщество, которое я строю для тех, кто хочет создавать, а не потреблять."}
            </p>
            <div className="mt-4 flex items-center gap-4">
              <a
                href="https://t.me/sukhov_live"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#A0A0B8] hover:text-white transition-colors"
              >
                <Send size={16} />
                Telegram
              </a>
              <a
                href="https://youtube.com/@Sukhov_live"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#A0A0B8] hover:text-white transition-colors"
              >
                <Youtube size={16} />
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
