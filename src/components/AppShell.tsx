"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Map,
  Calculator,
  FlaskConical,
  GraduationCap,
  Layers,
  Flame,
  Sparkles,
  Sun,
  Moon,
  Menu,
  X,
  LogOut,
} from "lucide-react";
import { useProgress } from "@/context/ProgressContext";

const NAV_ITEMS = [
  { href: "/", label: "Oversikt", icon: LayoutDashboard },
  { href: "/veikart", label: "Veikart 2027", icon: Map },
  { href: "/matematikk", label: "Matematikk 2P-Y", icon: Calculator },
  { href: "/naturfag", label: "Naturfag B", icon: FlaskConical },
  { href: "/eksamen", label: "Eksamenslab", icon: GraduationCap },
  { href: "/verktoy", label: "Formler & Kort", icon: Layers },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { progress, streak, toggleTheme } = useProgress();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (pathname === "/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setMobileMenuOpen(false);
    router.replace("/login");
    router.refresh();
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50 text-slate-900 dark:bg-[#090e1a] dark:text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 lg:fixed lg:inset-y-0 border-r border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0d1424] z-30">
        <div className="px-5 py-5 border-b border-slate-200/70 dark:border-slate-800/80">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-900 via-blue-950 to-emerald-900 flex items-center justify-center shadow-sm ring-1 ring-slate-900/10 dark:ring-white/10">
              <FlaskConical className="h-5 w-5 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
            <div>
              <div className="font-extrabold text-lg tracking-tight leading-none text-slate-900 dark:text-white">
                Bongo<span className="text-blue-600 dark:text-sky-400">Lab</span>
              </div>
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                Eksamen Våren 2027
              </div>
            </div>
          </Link>
        </div>

        {/* Student pill */}
        <div className="px-4 pt-4">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800 p-3">
            <div className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-600 to-emerald-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                LA
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                  Lenard Ivar B. Amundsen
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  2P-Y (MAT1151) · Naturfag B
                </p>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-800/80 px-2.5 py-1.5 border border-slate-200/70 dark:border-slate-700/70">
                <Flame className="h-3.5 w-3.5 text-amber-500 shrink-0" />
                <span className="text-xs font-bold">{streak} dager</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-lg bg-white dark:bg-slate-800/80 px-2.5 py-1.5 border border-slate-200/70 dark:border-slate-700/70">
                <Sparkles className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                <span className="text-xs font-bold">{progress.xp} XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-sky-300 shadow-xs ring-1 ring-blue-200/70 dark:ring-blue-800/60"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Icon className={`h-4.5 w-4.5 shrink-0 ${active ? "text-blue-600 dark:text-sky-400" : "text-slate-400 dark:text-slate-500"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Footer controls */}
        <div className="p-4 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between gap-2">
          <button
            onClick={handleLogout}
            type="button"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 dark:hover:bg-rose-950/40 dark:hover:text-rose-300 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Logg ut</span>
          </button>
          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Bytt mellom lys og mørk modus"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            {progress.theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-amber-400" />
                <span>Lys</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-slate-600" />
                <span>Mørk</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <header className="no-print lg:hidden sticky top-0 z-40 bg-white/90 dark:bg-[#0d1424]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center justify-between px-4 h-15">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center">
              <FlaskConical className="h-4 w-4 text-emerald-400" />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight">
                Bongo<span className="text-blue-600 dark:text-sky-400">Lab</span>
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50 px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              <Flame className="h-3.5 w-3.5" />
              <span>{streak}</span>
            </div>
            <button
              onClick={toggleTheme}
              type="button"
              aria-label="Bytt tema"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            >
              {progress.theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              type="button"
              aria-label="Meny"
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0d1424] px-3 py-3 space-y-1 shadow-lg">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold ${
                    active
                      ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-sky-300"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer"
            >
              <LogOut className="h-4.5 w-4.5" />
              <span>Logg ut</span>
            </button>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 lg:pl-68 min-w-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-20 lg:pb-12">
          {children}
        </div>
      </main>
    </div>
  );
}
