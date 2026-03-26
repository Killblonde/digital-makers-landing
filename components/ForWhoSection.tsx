"use client";

import { Briefcase, Megaphone, User, GraduationCap } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const items = [
  {
    icon: Briefcase,
    title: "Предприниматели",
    text: "Автоматизируйте рутину, создавайте MVP продуктов и не зависьте от подрядчиков",
  },
  {
    icon: Megaphone,
    title: "Маркетологи и SMM",
    text: "Воронки, боты, AI-контент — инструменты, которые экономят часы каждый день",
  },
  {
    icon: User,
    title: "Фрилансеры",
    text: "Берите проекты на разработку без команды. Claude Code позволяет одному человеку делать работу целого отдела",
  },
  {
    icon: GraduationCap,
    title: "Новички без техзнаний",
    text: "Пошаговые инструкции, поддержка комьюнити и готовые решения. Здесь не нужно уметь кодить",
  },
];

export default function ForWhoSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Для тех, кто хочет создавать, а не просто наблюдать
        </h2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
