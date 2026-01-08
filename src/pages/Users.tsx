import { useEffect, useState } from "react";
import { supabase } from "../api/supabase";
import { useNavigate } from "react-router-dom";
import {
  FiUser,
  FiShield,
  FiMail,
  FiEdit2,
  FiTrash2,
  FiUserPlus,
} from "react-icons/fi";

interface User {
  id: number;
  username: string;
  role: string;
  email?: string;
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data, error } = await supabase.from("users").select("*");
      if (error) {
        console.error("Error fetching users:", error.message);
      } else {
        setUsers(data || []);
      }
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const handleDeleteUser = async (id: number) => {
    const { error } = await supabase.from("users").delete().eq("id", id);

    if (error) {
      console.error("Delete error:", error.message);
    } else {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-black tracking-tight">
            User Management
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            จัดการสิทธิ์การเข้าใช้งานและสมาชิกในระบบ
          </p>
        </div>
        <a
          href="/AddUser"
          className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-md"
        >
          <FiUserPlus /> Add New User
        </a>
      </div>

      {/* User Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <p>Loading...</p>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="bg-white dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group"
            >
              {/* ตกแต่งแถบสีตาม Role */}
              <div
                className={`absolute top-0 left-0 w-1.5 h-full ${
                  user.role === "admin" ? "bg-rose-500" : "bg-blue-500"
                }`}
              />

              <div className="flex items-start gap-4">
                {/* Avatar */}
                <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-300 text-xl font-bold">
                  {user.username[0]?.toUpperCase()}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">
                      {user.username}
                    </h3>
                    <RoleBadge role={user.role} />
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                    <FiMail className="text-xs" /> {user.email || "no-email"}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-6 pt-4 border-t border-gray-50 dark:border-gray-700">
                <button
                  onClick={() => navigate(`/EditUser/${user.id}`)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <FiEdit2 size={14} /> Edit
                </button>
                <button
                  onClick={() => handleDeleteUser(user.id)}
                  className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg transition-colors"
                >
                  <FiTrash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// Component ย่อยสำหรับ Badge แสดงสิทธิ์
function RoleBadge({ role }: { role: string }) {
  const isAdmin = role.toLowerCase() === "admin";
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
        isAdmin
          ? "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400"
          : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
      }`}
    >
      {isAdmin && <FiShield size={10} />}
      {role}
    </span>
  );
}
