import { Link } from "react-router-dom";
import {
  FiBox,
  FiUsers,
  FiPieChart,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";

export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decor - เพิ่มลูกเล่นวงกลมฟุ้งๆ ด้านหลัง */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-400/10 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 text-center animate-slide-up">
        {/* Hero Section */}
        <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
            ✨ Version 1.0 is now live
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
          Manage your Business <br />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
            with Intelligence
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
          {import.meta.env.VITE_APP_NAME || "MiniERP"}{" "}
          ช่วยให้คุณจัดการสต็อกสินค้า ติดตามผู้ใช้งาน
          และวิเคราะห์ข้อมูลในระบบเดียว ด้วย UI
          ที่ออกแบบมาเพื่อความคล่องตัวสูงสุด
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-20">
          <Link
            to="/products"
            className="btn-primary flex items-center gap-2 text-lg px-8"
          >
            Get Started <FiArrowRight />
          </Link>
          <a
            href="#features"
            className="px-8 py-2.5 rounded-xl font-medium border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-slate-800 transition-all"
          >
            Learn More
          </a>
        </div>

        {/* Quick Links Grid */}
        <div
          id="features"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left"
        >
          <QuickLink
            title="Inventory"
            description="จัดการสินค้า สต็อก และราคาสินค้าแบบ Real-time"
            href="/products"
            icon={<FiBox />}
            color="text-blue-600 bg-blue-50 dark:bg-blue-900/20"
          />
          <QuickLink
            title="User Management"
            description="ควบคุมสิทธิ์การเข้าถึงและความปลอดภัยของผู้ใช้"
            href="/users"
            icon={<FiUsers />}
            color="text-rose-600 bg-rose-50 dark:bg-rose-900/20"
          />
          <QuickLink
            title="Dashboard"
            description="สรุปภาพรวมและสถิติสำคัญในรูปแบบกราฟ"
            href="/dashboard"
            icon={<FiPieChart />}
            color="text-amber-600 bg-amber-50 dark:bg-amber-900/20"
          />
          <QuickLink
            title="Communication"
            description="ติดต่อสอบถามหรือรับการสนับสนุนจากทีมงาน"
            href="/contact"
            icon={<FiMail />}
            color="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20"
          />
        </div>
      </div>
    </div>
  );
}

function QuickLink({ title, description, href, icon, color }: any) {
  return (
    <Link
      to={href}
      className="group p-8 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all bg-white dark:bg-slate-900 soft-shadow"
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform ${color}`}
      >
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
        {title}
        <FiArrowRight className="opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all text-sm" />
      </h3>
      <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-sm">
        {description}
      </p>
    </Link>
  );
}
