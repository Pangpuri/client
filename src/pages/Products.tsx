import { useEffect, useState } from "react";
import { supabase } from "../api/supabase";
import {
  FiBox,
  FiPlus,
  FiMoreVertical,
  FiTrendingUp,
  FiSearch,
  FiFilter,
} from "react-icons/fi";
import { Link } from "react-router-dom";

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
}

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase.from("products").select("*");
      if (error) {
        console.error("Supabase error:", error.message);
        setError("Failed to load products");
      } else {
        setProducts(data || []);
        setFilteredProducts(data || []);
      }
      setLoading(false);
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const results = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(results);
  }, [searchTerm, products]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );

  const handleDelete = async (id: number) => {
    const { error } = await supabase.from("products").delete().eq("id", id);

    if (error) {
      console.error("Delete error:", error.message);
      setError("Failed to delete product");
    } else {
      // อัปเดต state ให้ตาราง refresh โดยไม่ต้อง reload หน้า
      setProducts(products.filter((p) => p.id !== id));
      setFilteredProducts(filteredProducts.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto animate-slide-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight">
            Inventory Management
          </h2>
          <p className="text-slate-500 dark:text-slate-400">
            ตรวจสอบจำนวนสินค้าและจัดการคลังสินค้าแบบ Real-time
          </p>
        </div>
        <Link
          to="/AddProduct"
          className="btn-primary flex items-center justify-center gap-2 shadow-blue-500/20"
        >
          <FiPlus /> Add New Product
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Products"
          value={products.length}
          icon={<FiBox />}
          color="bg-blue-600 shadow-blue-500/20"
        />
        <StatCard
          title="Low Stock Alert"
          value={products.filter((p) => p.stock < 10 && p.stock > 0).length}
          icon={<FiTrendingUp />}
          color="bg-orange-500 shadow-orange-500/20"
        />
        <StatCard
          title="Total Inventory Value"
          value={`${products
            .reduce((acc, p) => acc + p.price * p.stock, 0)
            .toLocaleString()} ฿`}
          icon={<FiBox />}
          color="bg-emerald-600 shadow-emerald-500/20"
        />
      </div>

      {/* Search */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search products by name..."
            className="w-full pl-10 pr-4 py-2.5"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-50 transition-all">
          <FiFilter /> Filter
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden soft-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 text-[11px] uppercase tracking-[0.1em]">
                <th className="px-6 py-4 font-bold">Product Information</th>
                <th className="px-6 py-4 font-bold text-center">Stock Level</th>
                <th className="px-6 py-4 font-bold text-right">Unit Price</th>
                <th className="px-6 py-4 font-bold text-center">
                  Availability
                </th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredProducts.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group"
                >
                  {/* ข้อมูลสินค้า */}
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {p.name}
                    </div>
                    <div className="text-xs text-slate-400">
                      SKU: PROD-{p.id.toString().padStart(4, "0")}
                    </div>
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-4 text-center">
                    <div
                      className={`inline-flex items-center justify-center min-w-[3rem] py-1 rounded-md font-mono text-sm ${
                        p.stock < 10
                          ? "text-red-600 bg-red-50 dark:bg-red-900/20 font-bold"
                          : "text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      {p.stock}
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-4 text-right">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {p.price.toLocaleString()}
                    </span>
                    <span className="ml-1 text-xs text-slate-400">฿</span>
                  </td>

                  {/* Availability */}
                  <td className="px-6 py-4 text-center">
                    <StatusBadge stock={p.stock} />
                  </td>

                  {/* Action ปุ่ม Edit/Delete */}
                  <td className="px-6 py-4 text-right space-x-2">
                    <Link
                      to={`/EditProduct/${p.id}`}
                      className="px-3 py-1 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 transition"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="py-20 text-center">
            <FiBox className="mx-auto text-4xl text-slate-300 mb-4" />
            <p className="text-slate-500">
              No products found matching your criteria.
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 text-center rounded-xl border border-red-100 dark:border-red-900/20">
          {error}
        </div>
      )}
    </div>
  );
}

// Badge สถานะสินค้า
function StatusBadge({ stock }: { stock: number }) {
  if (stock <= 0)
    return (
      <span className="px-2.5 py-1 text-[10px] font-bold uppercase bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full">
        Out of Stock
      </span>
    );
  if (stock < 10)
    return (
      <span className="px-2.5 py-1 text-[10px] font-bold uppercase bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400 rounded-full">
        Low Stock
      </span>
    );
  return (
    <span className="px-2.5 py-1 text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full">
      Active
    </span>
  );
}

// Card แสดงสถิติ
function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-5 transition-transform hover:scale-[1.02]">
      <div className={`p-4 rounded-2xl text-white text-xl shadow-lg ${color}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1">
          {title}
        </p>
        <p className="text-2xl font-black text-slate-900 dark:text-white leading-none">
          {value}
        </p>
      </div>
    </div>
  );
}
