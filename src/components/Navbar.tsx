import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "./ThemeProvider";

interface NavLinkProps {
  to: string;
  label: string;
  active: boolean;
  onClick?: () => void;
}

export default function Navbar() {
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 dark:bg-slate-900/70 border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex justify-between items-center">
        {/* Logo Section */}
        <Link to="/" className="flex items-center gap-2 group">
          <h2 className="font-extrabold text-lg md:text-xl lg:text-2xl">
            {import.meta.env.VITE_APP_NAME || "MiniERP"}
          </h2>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 text-gray-600 dark:text-gray-400">
          <NavLink
            to="/products"
            label="Products"
            active={location.pathname === "/products"}
          />
          <NavLink
            to="/users"
            label="Users"
            active={location.pathname === "/users"}
          />
          <NavLink
            to="/dashboard"
            label="Dashboard"
            active={location.pathname === "/dashboard"}
          />
          <NavLink
            to="/contact"
            label="Contact"
            active={location.pathname === "/contact"}
          />
        </nav>

        {/* Mobile Menu Button & Action Buttons */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggle}
            className={`p-2 rounded-full transition-all duration-300 ${
              theme === "light"
                ? "bg-gray-100 hover:bg-gray-200 text-gray-800"
                : "bg-slate-700 hover:bg-slate-600 text-white ring-1 ring-blue-400"
            }`}
            aria-label="Toggle Theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <a
            href="https://resume.superresume.com/ViewResume?Key=OICZkxEdRo7UAJsAxIdZZdkoECEuQF&Enc=sryygidtMpuzPYfSLcWLdorTTWro&_gl=1*1c0zlgj*_gcl_au*MTUwNTkyMTYwNC4xNzY2NTU5NjM4LjE2ODg0MjIxNDEuMTc2NjU3MDc4NS4xNzY2NTcwODQ4*_ga*MTA3OTk4MjI3My4xNzY2NTU5NjM4*_ga_QWCXJT2JHN*czE3NjcyNjI4OTkkbzUkZzAkdDE3NjcyNjI4OTkkajYwJGwwJGgw&_ga=2.164206648.68318956.1767258377-1079982273.1766559638&viewTemplateFullSupE=C&viewOldVersion=1"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-full transition-colors"
          >
            Resume
          </a>

          {/* Hamburger Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="p-2 rounded-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle Menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full h-screen bg-white/90 dark:bg-slate-900/90 backdrop-blur-md flex flex-col items-center pt-8">
          <nav className="flex flex-col items-center gap-6 text-lg">
            <NavLink
              to="/products"
              label="Products"
              active={location.pathname === "/products"}
              onClick={closeMenu}
            />
            <NavLink
              to="/users"
              label="Users"
              active={location.pathname === "/users"}
              onClick={closeMenu}
            />
            <NavLink
              to="/dashboard"
              label="Dashboard"
              active={location.pathname === "/dashboard"}
              onClick={closeMenu}
            />
            <NavLink
              to="/contact"
              label="Contact"
              active={location.pathname === "/contact"}
              onClick={closeMenu}
            />
          </nav>
        </div>
      )}
    </header>
  );
}

function NavLink({ to, label, active, onClick }: NavLinkProps) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
        active
          ? "text-blue-600 bg-blue-50 dark:bg-blue-900/20"
          : "text-gray-600 dark:text-gray-400 hover:text-blue-500 hover:bg-gray-50 dark:hover:bg-gray-800"
      }`}
    >
      {label}
    </Link>
  );
}
