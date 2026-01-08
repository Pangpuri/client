import {
  FiArrowUpRight,
  FiArrowDownRight,
  FiDollarSign,
  FiPackage,
  FiUsers,
  FiShoppingCart,
} from "react-icons/fi";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

// ข้อมูลจำลอง (Mock Data)
const salesData = [
  { name: "Jan", sales: 4000, revenue: 2400 },
  { name: "Feb", sales: 3000, revenue: 1398 },
  { name: "Mar", sales: 2000, revenue: 9800 },
  { name: "Apr", sales: 2780, revenue: 3908 },
  { name: "May", sales: 1890, revenue: 4800 },
  { name: "Jun", sales: 2390, revenue: 3800 },
];

export default function Dashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto animate-slide-up">
      {/* Welcome Section */}
      <div className="mb-8">
       
<h2 className="text-3xl font-black tracking-tight">
  Business Overview
</h2>
        <p className="text-slate-500 dark:text-slate-400">
          สรุปภาพรวมยอดขายและข้อมูลคลังสินค้าประจำเดือนนี้
        </p>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <SummaryCard
          title="Total Revenue"
          value="฿124,500"
          change="+12.5%"
          isPositive={true}
          icon={<FiDollarSign />}
          color="bg-blue-600"
        />
        <SummaryCard
          title="Total Orders"
          value="1,240"
          change="+5.2%"
          isPositive={true}
          icon={<FiShoppingCart />}
          color="bg-emerald-600"
        />
        <SummaryCard
          title="Active Users"
          value="856"
          change="-2.4%"
          isPositive={false}
          icon={<FiUsers />}
          color="bg-purple-600"
        />
        <SummaryCard
          title="Products in Stock"
          value="4,200"
          change="+18%"
          isPositive={true}
          icon={<FiPackage />}
          color="bg-orange-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart - Area Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 soft-shadow">
          <h3 className="text-white text-lg font-bold mb-6 flex items-center gap-2">
            Revenue Analytics{" "}
            <span className="text-xs font-normal text-blue-400">
              (Last 6 Months)
            </span>
          </h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                  className="dark:stroke-slate-800"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  itemStyle={{ color: "#fff" }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRev)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Secondary Chart - Recent Orders / List */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 soft-shadow">
          <h3 className="text-white text-lg font-bold mb-6">Recent Activities</h3>
          <div className="space-y-6">
            <ActivityItem
              name="สมชาย ใจดี"
              action="สั่งซื้อ iPhone 15 Pro"
              time="2 mins ago"
              price="+฿45,000"
            />
            <ActivityItem
              name="วิภา พร"
              action="เพิ่มสินค้าใหม่ในสต็อก"
              time="15 mins ago"
              price="Stock Update"
            />
            <ActivityItem
              name="System"
              action="สำรองข้อมูลเรียบร้อย"
              time="1 hour ago"
              price="Backup"
            />
            <ActivityItem
              name="นลินี รักเรียน"
              action="สมัครสมาชิกใหม่"
              time="3 hours ago"
              price="New User"
            />
          </div>
          <button className="w-full mt-8 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
            View All Reports
          </button>
        </div>
      </div>
    </div>
  );
}

// Sub-components
function SummaryCard({ title, value, change, isPositive, icon, color }: any) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 soft-shadow transition-all hover:scale-[1.02]">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl text-white shadow-lg ${color}`}>
          {icon}
        </div>
        <div
          className={`flex items-center text-xs font-bold ${
            isPositive ? "text-emerald-500" : "text-rose-500"
          }`}
        >
          {isPositive ? <FiArrowUpRight /> : <FiArrowDownRight />} {change}
        </div>
      </div>
      <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
        {title}
      </p>
      <p className="text-2xl font-black text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}

function ActivityItem({ name, action, time, price }: any) {
  return (
    <div className="flex items-center justify-between group cursor-default">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-500 text-xs">
          {name.substring(0, 2)}
        </div>
        <div>
          <p className="text-sm font-bold dark:text-white">{name}</p>
          <p className="text-xs text-slate-500">{action}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-xs font-bold text-blue-600 dark:text-blue-400">
          {price}
        </p>
        <p className="text-[10px] text-slate-400">{time}</p>
      </div>
    </div>
  );
}
