import React from "react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 p-8 text-black">
      <h1 className="text-3xl font-bold mb-6">About Neon Apocalypse</h1>

      {/* Vision Section */}
      <div className="bg-white/30 backdrop-blur-md rounded-xl p-6 shadow-lg mb-6">
        <h2 className="text-2xl font-semibold mb-4">Vision</h2>
        <p className="text-gray-800">
          Neon Apocalypse is a futuristic storefront project designed to showcase
          full-stack development skills. It blends sci-fi aesthetics with modern
          ERP features, demonstrating CRUD, checkout flows, and admin dashboards
          in a reviewer-friendly way.
        </p>
      </div>

      {/* Team Section */}
      <div className="bg-white/30 backdrop-blur-md rounded-xl p-6 shadow-lg mb-6">
        <h2 className="text-2xl font-semibold mb-4">Team</h2>
        <p className="text-gray-800">
          This project was created by Pang, a visionary solo developer with
          expertise in backend (Laravel, Node.js), frontend (React, Next.js),
          and hybrid UI design. The goal is to demonstrate technical mastery and
          creative direction in one cohesive portfolio piece.
        </p>
      </div>

      {/* Project Info Section */}
      <div className="bg-white/30 backdrop-blur-md rounded-xl p-6 shadow-lg">
        <h2 className="text-2xl font-semibold mb-4">Project Info</h2>
        <ul className="list-disc pl-6 text-gray-800 space-y-2">
          <li>Frontend: React + TypeScript + TailwindCSS</li>
          <li>Backend: Node.js / Supabase integration</li>
          <li>Features: Products CRUD, Checkout, Receipt Modal, Admin Dashboard</li>
          <li>Design: Glassmorphism UI with monochrome theme</li>
        </ul>
      </div>
    </div>
  );
}
