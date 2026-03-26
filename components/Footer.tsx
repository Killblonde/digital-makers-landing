import { Send, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-[#A0A0B8]">
        <div className="text-center md:text-left">
          <p>&copy; 2026 Digital Makers Club. Роман Сухов</p>
          <p className="mt-1">ИНН: 540697506367</p>
        </div>
        <div className="flex items-center gap-6">
          <a
            href="https://t.me/sukhov_live"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Send size={16} />
            @sukhov_live
          </a>
          <a
            href="https://youtube.com/@Sukhov_live"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Youtube size={16} />
            @Sukhov_live
          </a>
        </div>
      </div>
    </footer>
  );
}
