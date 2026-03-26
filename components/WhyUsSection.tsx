"use client";

import {
  RefreshCw,
  MessageCircle,
  Hammer,
  Cpu,
  Package,
  HeadphonesIcon,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const points = [
  {
    icon: RefreshCw,
    title: "Новый контент каждую неделю",
    text: "Уроки, разборы кейсов, обновления инструментов",
  },
  {
    icon: MessageCircle,
    title: "Поддержка 24/7",
    text: "Комьюнити в Telegram, где всегда помогут",
  },
  {
    icon: Hammer,
    title: "Практика с первого дня",
    text: "Не теория ради теории, а реальные проекты",
  },
  {
    icon: Cpu,
    title: "Актуальные инструменты",
    text: "Claude Code, n8n, ChatGPT и другие AI-сервисы",
  },
  {
    icon: Package,
    title: "Готовые решения",
    text: "Шаблоны, воркфлоу, боты — бери и внедряй",
  },
  {
    icon: HeadphonesIcon,
    title: "Личная поддержка автора",
    text: "Роман Сухов отвечает на вопросы лично",
  },
];

export default function WhyUsSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Не просто курсы — среда, в которой ты растёшь
        </h2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="flex gap-4 rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl hover:border-white/20 transition-all duration-300"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg bg-white/10 flex items-center justify-center">
                  <Icon size={20} className="text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{p.title}</h3>
                  <p className="text-sm text-[#A0A0B8]">{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
