import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-black">
                M
              </div>
              <span className="font-bold text-slate-800 dark:text-white tracking-tight">
                MiniERP
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              © {currentYear} • Built with ❤️ by{" "}
              <span className="text-blue-600 dark:text-blue-400 font-medium">
                Pangpuri
              </span>
            </p>
          </div>

          {/* Tech Badge - โชว์ของแบบเรียบๆ */}
          <div className="hidden lg:block">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-bold bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full">
              React • Tailwind v4 • TypeScript • Supabase
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <SocialIcon
              href="https://github.com/Pangpuri/"
              icon={<FiGithub />}
              label="GitHub"
            />
            <SocialIcon
              href="https://www.linkedin.com/in/khunsorn-adisorn"
              icon={<FiLinkedin />}
              label="LinkedIn"
            />
            <SocialIcon
              href="mailto:xsasis0040@gmail.com"
              icon={<FiMail />}
              label="Email"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

// Component ย่อยสำหรับ Social Icon ที่ดูสะอาดขึ้น
function SocialIcon({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex items-center justify-center w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 transition-all duration-300 shadow-sm"
    >
      <span className="text-lg">{icon}</span>
    </a>
  );
}
