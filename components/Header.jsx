import { useState } from "react";
import { Bell, LayoutGrid, Search, Menu } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  const NavLinks = () => (
    <nav className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 text-sm">
      <a href="#" className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition">
        <LayoutGrid className="w-4 h-4" />
        <span>Job Category</span>
      </a>
      <a href="#" className="inline-flex items-center gap-2 text-slate-200 hover:text-white transition">
        <Search className="w-4 h-4" />
        <span>Find Jobs</span>
      </a>
      <div className="relative inline-flex items-center">
        <Bell className="w-5 h-5 text-slate-200" />
        <span className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
          29
        </span>
      </div>
      <img
        src="https://i.pravatar.cc/32?img=68"
        alt="Profile"
        className="w-7 h-7 rounded-full ring-2 ring-slate-700/50"
      />
      <button className="md:ml-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 font-medium text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-purple-400/50 transition">
        + Post a Job
      </button>
    </nav>
  );

  return (
    <header className="sticky top-4 z-50">
      <div className="container mx-auto px-4">
        <div className="gradient-border">
          <div className="gradient-border-inner bg-slate-900/70 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60">
            <div className="flex items-center justify-between px-4 py-3 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="size-9 rounded-lg bg-gradient-to-br from-indigo-500/30 via-purple-500/30 to-pink-500/30 grid place-items-center">
                  <span className="text-xs font-bold text-indigo-300">AI</span>
                </div>
                <div>
                  <div className="text-white font-semibold leading-none">Tallento.ai</div>
                  <div className="text-[11px] text-slate-400 -mt-0.5">Where AI Meets Ambition</div>
                </div>
              </div>

              <div className="hidden md:block">
                <NavLinks />
              </div>

              <button
                aria-label="Open menu"
                className="md:hidden inline-flex items-center justify-center rounded-lg p-2 hover:bg-white/5"
                onClick={() => setOpen(v => !v)}
              >
                <Menu className="w-5 h-5 text-slate-200" />
              </button>
            </div>

            {open && (
              <div className="md:hidden px-4 pb-4">
                <NavLinks />
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
