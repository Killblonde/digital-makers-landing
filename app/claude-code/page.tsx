import type { Metadata } from "next";
import CourseHero from "@/components/CourseHero";
import CourseForWhoSection from "@/components/CourseForWhoSection";
import CourseResultsSection from "@/components/CourseResultsSection";
import CourseProgramSection from "@/components/CourseProgramSection";
import VideoSection from "@/components/VideoSection";
import AuthorSection from "@/components/AuthorSection";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Курс по Claude Code — Digital Makers",
  description:
    "18 уроков от установки до продакшена. Создавай приложения, сайты и автоматизации с помощью одного AI-инструмента.",
};

export default function ClaudeCodePage() {
  return (
    <>
      <CourseHero />
      <CourseForWhoSection />
      <CourseResultsSection />
      <CourseProgramSection />
      <VideoSection />
      <AuthorSection compact />
      <CTASection
        title="18 уроков. Один инструмент. Любые проекты."
        subtitle="Доступ к курсу — внутри подписки Digital Makers"
        buttonText="Вступить в клуб и начать →"
      />
    </>
  );
}
