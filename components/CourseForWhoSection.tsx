"use client";

import { Sparkles, ArrowUpRight, DollarSign } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const items = [
  {
    icon: Sparkles,
    title: "Ты новичок",
    text: "Никогда не кодил, но хочешь создавать свои продукты. Claude Code делает это возможным без знания программирования.",
  },
  {
    icon: ArrowUpRight,
    title: "Ты уже пробовал вайб-кодинг",
    text: "Пользовался Lovable или другими инструментами, но хочешь перейти на более мощный уровень.",
  },
  {
    icon: DollarSign,
    title: "Ты хочешь зарабатывать на разработке",
    text: "Бери заказы на сайты, приложения, автоматизации. Один человек с Claude Code заменяет маленькую команду.",
  },
];

export default function CourseForWhoSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Подойдёт тебе, если...
        </h2>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
                  <Icon size={24} className="text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-[#A0A0B8] leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
