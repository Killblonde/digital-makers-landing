"use client";

import { Star } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    quote: "Сэкономил 6 часов за первую неделю",
    name: "Михаил",
    role: "маркетолог",
  },
  {
    quote: "Наконец понял, как работает n8n",
    name: "Анна",
    role: "предприниматель",
  },
  {
    quote: "Есть ощущение поддержки",
    name: "Дмитрий",
    role: "фрилансер",
  },
  {
    quote: "Делаю ботов, лендинги, рассылки — сам!",
    name: "Елена",
    role: "владелец агентства",
  },
];

function Stars() {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          Что говорят участники клуба
        </h2>

        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl p-6 bg-white/5 border border-white/10 backdrop-blur-xl"
            >
              <Stars />
              <p className="mt-4 text-lg font-medium leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-4 text-sm text-[#A0A0B8]">
                {t.name}, {t.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
