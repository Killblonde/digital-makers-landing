"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/20 blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-500/20 blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-8 text-sm font-medium rounded-full border border-white/10 bg-white/5 text-[#A0A0B8]">
            Digital Makers Club
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl mx-auto"
        >
          <span className="bg-gradient-to-r from-purple-400 via-purple-300 to-blue-400 bg-clip-text text-transparent">
            Создавай AI-продукты, приложения и автоматизации
          </span>{" "}
          — без единой строчки кода
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-[#A0A0B8] max-w-2xl mx-auto leading-relaxed"
        >
          Закрытый клуб, где ты осваиваешь самые мощные AI-инструменты и
          начинаешь создавать реальные проекты. От нейросетей до полноценной
          разработки на Claude Code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://t.me/digitalmakers_pay_bot"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 text-base font-medium rounded-full bg-gradient-to-r from-purple-500 to-blue-500 hover:brightness-110 transition-all shadow-[0_0_40px_rgba(108,60,225,0.3)]"
          >
            Вступить в клуб &rarr;
          </a>
          <a
            href="#intro-video"
            className="px-8 py-3.5 text-base font-medium rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-all text-[#A0A0B8] hover:text-white"
          >
            Посмотреть вводный урок
          </a>
        </motion.div>
      </div>
    </section>
  );
}
