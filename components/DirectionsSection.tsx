"use client";

import { Brain, Zap, Rocket } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

const directions = [
  {
    icon: Brain,
    badge: "Для новичков",
    title: "Нейростарт — основы AI",
    text: "Базовый курс для тех, кто начинает с нуля. Работа с ChatGPT, создание изображений, AI-аватары, графические нейросети. Фундамент, без которого дальше будет сложно.",
    featured: false,
  },
  {
    icon: Zap,
    badge: "Для практиков",
    title: "Автоматизации и воронки продаж",
    text: "Telegram-боты, умные воронки, интеграции с CRM. Создавай AI-помощников, которые работают на тебя 24/7. Курс по n8n и инструментам автоматизации.",
    featured: false,
  },
  {
    icon: Rocket,
    badge: "\uD83D\uDD25 Новинка",
    title: "Claude Code — полноценная AI-разработка",
    text: "Флагманское направление клуба. 18 уроков от установки до продакшена. Создавай сайты, приложения, SaaS-сервисы — всё через AI, без знания программирования. Один инструмент заменяет целую команду разработчиков.",
    featured: true,
  },
];

export default function DirectionsSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Три направления — один клуб
        </h2>
        <p className="mt-4 text-center text-[#A0A0B8] max-w-2xl mx-auto">
          Осваивай AI-инструменты по шагам: от основ до полноценной разработки
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {directions.map((d) => {
            const Icon = d.icon;
            return (
              <div
                key={d.title}
                className={`relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                  d.featured
                    ? "bg-white/[0.07] border-purple-500/40 shadow-[0_0_60px_rgba(108,60,225,0.15)]"
                    : "bg-white/5 border-white/10 hover:border-white/20"
                } backdrop-blur-xl`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                    d.featured
                      ? "bg-gradient-to-br from-purple-500 to-blue-500"
                      : "bg-white/10"
                  }`}
                >
                  <Icon size={24} className="text-white" />
                </div>
                <span
                  className={`inline-block px-3 py-1 mb-3 text-xs font-medium rounded-full ${
                    d.featured
                      ? "bg-purple-500/20 text-purple-300"
                      : "bg-white/10 text-[#A0A0B8]"
                  }`}
                >
                  {d.badge}
                </span>
                <h3 className="text-xl font-semibold mb-3">{d.title}</h3>
                <p className="text-sm text-[#A0A0B8] leading-relaxed">
                  {d.text}
                </p>
                {d.featured && (
                  <Link
                    href="/claude-code"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    Подробнее о курсе &rarr;
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
