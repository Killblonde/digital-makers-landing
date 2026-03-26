"use client";

import { AppWindow, Unplug, ShoppingCart, Layers } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const results = [
  {
    icon: AppWindow,
    title: "Создаёшь любые приложения",
    text: "Сайты, SaaS, боты, дашборды",
  },
  {
    icon: Unplug,
    title: "Не зависишь от разработчиков",
    text: "Один инструмент заменяет Figma, конструкторы и фрилансеров",
  },
  {
    icon: ShoppingCart,
    title: "Берёшь заказы",
    text: "Можешь продавать разработку как услугу",
  },
  {
    icon: Layers,
    title: "Понимаешь архитектуру",
    text: "Не просто тыкаешь кнопки, а понимаешь, как устроена система",
  },
];

export default function CourseResultsSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Результат — не знания, а навык
        </h2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {results.map((r) => {
            const Icon = r.icon;
            return (
              <div
                key={r.title}
                className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl hover:border-white/20 hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mx-auto mb-4">
                  <Icon size={24} className="text-purple-400" />
                </div>
                <h3 className="font-semibold mb-2">{r.title}</h3>
                <p className="text-sm text-[#A0A0B8]">{r.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
