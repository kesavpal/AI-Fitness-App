import {
  ActivityIcon,
  HomeIcon,
  UserIcon,
  SunIcon,
  MoonIcon,
  UtensilsIcon,
  PersonStanding
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

const Sidebar = () => {
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { path: "/", label: "Home", icon: HomeIcon },
    { path: "/food", label: "Food", icon: UtensilsIcon },
    { path: "/activity", label: "Activity", icon: ActivityIcon },
    { path: "/profile", label: "Profile", icon: UserIcon },
  ];

  return (
    <nav className="flex flex-col w-64 min-h-screen bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800 p-6 transition-colors duration-200">

      {/* Logo */}
      <div className="flex items-center gap-3 mb-8">
        <div className="size-10 rounded-xl bg-emerald-500 flex items-center justify-center">
          <PersonStanding className="size-7 text-white" />
        </div>

        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
          FitTrack
        </h1>
      </div>

      {/* Nav Links */}
      <div className="flex flex-col gap-2 flex-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400 font-medium"
                  : "text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-700 dark:hover:text-slate-200"
              }`
            }
          >
            <item.icon className="size-5" />
            <span className="text-base">{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="flex items-center gap-3 px-4 py-3 w-full text-slate-500
        dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800
        hover:text-slate-700 dark:hover:text-slate-200 rounded-xl
        transition-colors duration-200"
      >
        {theme === "light" ? (
          <MoonIcon className="size-5" />
        ) : (
          <SunIcon className="size-5" />
        )}

        <span>
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </span>
      </button>

    </nav>
  );
};

export default Sidebar;