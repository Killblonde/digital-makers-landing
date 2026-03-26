"use client";

import AnimatedSection from "./AnimatedSection";

const plans = [
  { duration: "1 месяц", label: "Попробовать", featured: false },
  { duration: "3 месяца", label: "Популярный", featured: false },
  { duration: "6 месяцев", label: "Рекомендуемый", featured: true },
  { duration: "12 месяцев", label: "Максимум экономии", featured: false },
];

export default function PricingSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Выбери свой формат
        </h2>
        <p className="mt-4 text-center text-[#A0A0B8] max-w-2xl mx-auto">
          Все направления, все курсы, вся поддержка — в одной подписке
        </p>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.duration}
              className={`relative rounded-2xl p-6 border backdrop-blur-xl flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? "bg-white/[0.07] border-purple-500/40 shadow-[0_0_60px_rgba(108,60,225,0.15)]"
                  : "bg-white/5 border-white/10 hover:border-white/20"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs font-medium rounded-full bg-gradient-to-r from-purple-500 to-blue-500">
                  Рекомендуемый
                </span>
              )}
              <h3 className="text-2xl font-bold mt-2">{plan.duration}</h3>
              <p className="mt-2 text-sm text-[#A0A0B8]">{plan.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://t.me/digitalmakers_pay_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 text-base font-medium rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:brightness-110 transition-all shadow-[0_0_40px_rgba(108,60,225,0.3)]"
          >
            Узнать тарифы и вступить в клуб &rarr;
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
}
