import { useState } from "react";
import { supabase } from "../api/supabase";
import { useNavigate } from "react-router-dom";

export default function AddUser() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("viewer");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleAddUser = async () => {
    const { data, error } = await supabase
      .from("users")
      .insert([{ username, role, email }]);
    if (error) {
      alert("Error: " + error.message);
    } else {
      navigate("/users");
      setUsername("");
      setRole("viewer");
      setEmail("");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-3/5 rounded-2xl shadow-lg p-10 border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl font-black tracking-tight">Add New User</h2>

        <div className="space-y-6">
          <div>
            <label
              className="block text-sm font-semibold text-gray-900
             dark:text-gray-300 mb-2"
            >
              Username
            </label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label
              className="block text-sm font-semibold text-gray-900
             dark:text-gray-300 mb-2"
            >
              Email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div>
            <label
              className="block text-sm font-semibold text-gray-900
             dark:text-gray-300 mb-2"
            >
              Role
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white"
            >
              <option value="viewer">Viewer</option>
              <option value="editor">Editor</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button
            onClick={handleAddUser}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg shadow-md transition-all"
          >
            Add User
          </button>
        </div>
      </div>
    </div>
  );
}
