"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const lessons = [
  {
    num: 0,
    title: "Зачем тебе Claude Code",
    desc: "Стартовая точка. Без кода, без терминала — только суть. Разбираемся, почему Claude Code, а не десятки других инструментов. Что реально изменится после курса. Кому подойдёт — новичку с нуля или тому, кто уже пробовал вайб-кодинг.",
  },
  {
    num: 1,
    title: "Архитектура, тарифы и рабочее окружение",
    desc: "Почему Claude Code — это не просто ChatGPT в терминале? Изучаем внутреннее устройство: harness-обвязка, доступ к файловой системе, мультиагентность. Разбираем тарифы Anthropic. Устанавливаем Claude Code тремя способами: десктоп-приложение, терминал, расширение для VS Code.",
  },
  {
    num: 2,
    title: "Какую модель выбрать и как не сжечь лимиты",
    desc: "Opus, Sonnet, Haiku — три модели, но для разработки нужна одна. Что такое контекстное окно на 200K токенов. Как Claude Code сам управляет контекстом.",
  },
  {
    num: 3,
    title: "Первый проект: лендинг с нуля и настройка памяти",
    desc: "Генерируем полноценный лендинг одним промптом. Файл CLAUDE.md — системный промпт. Команда /init, модульные правила, архитектурные ограничения.",
  },
  {
    num: 4,
    title: "Терминал, Next.js и стратегия «сначала план»",
    desc: "Переносим проект в терминал. Конвертируем HTML в Next.js. Режим планирования: сначала план, потом код.",
  },
  {
    num: 5,
    title: "Субагенты и система памяти",
    desc: "Создаём первого кастомного субагента. Полная карта памяти Claude Code. Правильная работа с памятью экономит до 84% токенов.",
  },
  {
    num: 6,
    title: "Ежедневные команды и режимы работы",
    desc: "Slash-команды, три режима работы, настройка информационной панели в терминале.",
  },
  {
    num: 7,
    title: "Планирование на практике и параллельная разработка",
    desc: "Реальная задача: форма → уведомление в Telegram. Глубинное интервью с Claude Code. Параллельные агенты.",
  },
  {
    num: 8,
    title: "Визуальная разработка: режим Preview",
    desc: "Режим Preview — сайт рядом с чатом. Выделяешь элемент — описываешь, что поменять.",
  },
  {
    num: 9,
    title: "Управление контекстом: чтобы не терял нить",
    desc: "Из чего состоит контекст. Автоматическое сжатие. Правило: одна задача — одна сессия.",
  },
  {
    num: 10,
    title: "Сессии, продолжение работы и ветвление контекста",
    desc: "Resume восстанавливает прошлую сессию. Fork — копия сессии для экспериментов.",
  },
  {
    num: 11,
    title: "MCP: подключение внешних сервисов",
    desc: "Model Context Protocol. Подключаем Figma, базы данных, API, документацию.",
  },
  {
    num: 12,
    title: "Скиллы и плагины: расширяем возможности",
    desc: "Скиллы, плагины, маркетплейс, создание своих.",
  },
  {
    num: 13,
    title: "Командная работа агентов: максимальная производительность",
    desc: "Группы агентов работают параллельно. Фронтенд, бэкенд, тесты — одновременно.",
  },
  {
    num: 14,
    title: "Хуки: автоматизация внутри Claude Code",
    desc: "Хуки — события с автоматическими действиями. Триггеры для рутины.",
  },
  {
    num: 15,
    title: "Облачная разработка: работа без локальной машины",
    desc: "Облачные среды, удалённые серверы, работа из браузера.",
  },
  {
    num: 16,
    title: "Удалённое управление проектами",
    desc: "Управление Claude Code на удалённой машине. Процесс не прерывается при переключении устройств.",
  },
  {
    num: 17,
    title: "Итоги и следующие шаги",
    desc: "Чек-лист навыков, план развития, рекомендации по первым проектам.",
  },
];

function LessonAccordion({
  num,
  title,
  desc,
}: {
  num: number;
  title: string;
  desc: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setOpen(!open)}
        className="w-full py-5 flex items-center justify-between text-left gap-4"
      >
        <div className="flex items-center gap-4">
          <span className="shrink-0 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm font-medium text-[#A0A0B8]">
            {num}
          </span>
          <span className="font-medium">{title}</span>
        </div>
        <ChevronDown
          size={20}
          className={`shrink-0 text-[#A0A0B8] transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-48 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-sm text-[#A0A0B8] leading-relaxed pl-12">
          {desc}
        </p>
      </div>
    </div>
  );
}

export default function CourseProgramSection() {
  return (
    <AnimatedSection className="py-24">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          18 уроков — от нуля до продакшена
        </h2>
        <p className="mt-4 text-center text-[#A0A0B8]">
          Курс пополняется каждую неделю. Каждый урок — самодостаточный блок.
        </p>

        <div className="mt-12">
          {lessons.map((l) => (
            <LessonAccordion key={l.num} num={l.num} title={l.title} desc={l.desc} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
