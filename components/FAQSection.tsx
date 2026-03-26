"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const faqs = [
  {
    q: "Нужно ли уметь программировать?",
    a: "Нет. Все материалы рассчитаны на людей без технического бэкграунда. Claude Code пишет код за тебя — тебе нужно только описать задачу словами.",
  },
  {
    q: "Что входит в подписку?",
    a: "Доступ ко всем направлениям клуба: Нейростарт, автоматизации и воронки, курс по Claude Code. Плюс поддержка в чате и еженедельные обновления.",
  },
  {
    q: "Можно ли оплатить из-за границы?",
    a: "Да, принимаем рубли и евро.",
  },
  {
    q: "Как быстро я получу результат?",
    a: "Первый результат можно получить за один вечер. Установил Claude Code — создал первый проект.",
  },
  {
    q: "Курс по Claude Code уже полностью записан?",
    a: "Курс выходит модулями. Первые уроки уже доступны, новые добавляются каждую неделю. Anthropic обновляет Claude Code постоянно, и мы идём в ногу.",
  },
  {
    q: "А если мне не подойдёт?",
    a: "Ты можешь начать с подписки на 1 месяц, попробовать и решить. Никаких обязательств.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-5 flex items-center justify-between text-left gap-4"
      >
        <span className="font-medium">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-[#A0A0B8] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-40 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-sm text-[#A0A0B8] leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Частые вопросы
        </h2>
        <div>
          {faqs.map((faq) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
