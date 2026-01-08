import React from "react";
import { FiMail, FiPhone, FiGlobe, FiSend, FiMapPin } from "react-icons/fi";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! (Mocking functionality)");
  };

  return (
    <div className="min-h-[80vh] p-6 max-w-7xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="mb-12 text-center md:text-left">
        <h2 className="text-3xl font-black tracking-tight">
          Get in Touch
        </h2>
        <p className="text-slate-500 dark:text-slate-400">
          มีข้อสงสัยหรือต้องการสอบถามข้อมูลเพิ่มเติมเกี่ยวกับระบบ MiniERP
          ติดต่อเราได้ทันที
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Cards */}
        <div className="lg:col-span-1 space-y-4">
          <ContactInfoCard
            icon={<FiMail />}
            label="Email Address"
            value="xsasis0040@gmail.com"
            color="text-blue-600 bg-blue-50 dark:bg-blue-900/20"
          />
          <ContactInfoCard
            icon={<FiPhone />}
            label="Phone Number"
            value="+66 3119 5083"
            color="text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20"
          />
          <ContactInfoCard
            icon={<FiGlobe />}
            label="Portfolio"
            value="www.neon-apocalypse.dev"
            color="text-purple-600 bg-purple-50 dark:bg-purple-900/20"
          />
          <ContactInfoCard
            icon={<FiMapPin />}
            label="Location"
            value="Bangkae Bangkok, Thailand 10160"
            color="text-rose-600 bg-rose-50 dark:bg-rose-900/20"
          />
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 soft-shadow">
          <h3 className="text-xl font-bold mb-6 dark:text-white">
            Send a Message
          </h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                Message Topic
              </label>
              <select className="w-full">
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Feedback</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-600 dark:text-slate-400">
                Your Message
              </label>
              <textarea
                placeholder="How can we help you?"
                className="w-full"
                rows={5}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 px-10"
            >
              Send Message <FiSend />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Sub-component สำหรับ Contact Info
function ContactInfoCard({ icon, label, value, color }: any) {
  return (
    <div className="flex items-center gap-4 p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 transition-all hover:border-blue-500/50 group">
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 transition-transform group-hover:scale-110 ${color}`}
      >
        {icon}
      </div>
      <div className="overflow-hidden">
        <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
          {label}
        </p>
        <p className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
          {value}
        </p>
      </div>
    </div>
  );
}
