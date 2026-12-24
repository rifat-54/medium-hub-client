"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  Menu,
  X,
  ArrowRight,
  BookOpen,
  UserRound,
  LayoutDashboard,
} from "lucide-react";

import ThemeToggle from "./theme-toggle";
import LogoutButton from "./LogoutButton";
import { User } from "@/types/user";
import { ProfileDropdown } from "./navbar/ProfileDropdown";
import AuthButtons from "./navbar/AuthButtons";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Explore", href: "/explore" },
  { name: "Categories", href: "/categories" },
  { name: "About Us", href: "/about" },
];

type NavbarProps = {
  user: User | null;
};

export default function Navbar({ user }: NavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const closeMenu = () => setIsMenuOpen(false);

  return (
   <header className="sticky top-0 z-50 w-full border-b border-emerald-200/60 bg-[#E8F8F1]/95 shadow-sm backdrop-blur-xl dark:border-emerald-900/40 dark:bg-[#10251D]/95">

      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Medium Hub home"
        >
          <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-700/20 transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105">
            <BookOpen size={22} strokeWidth={2.2} />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Medium<span className="text-emerald-600 dark:text-emerald-400">Hub</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-emerald-200/60 bg-white/70 p-1 md:flex dark:border-white/10 dark:bg-white/5">

          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-emerald-600 text-white shadow-sm shadow-emerald-600/20"
                    : "text-slate-600 hover:bg-white hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-emerald-400"
                }`}
              >
                {link.name}
              </Link>
            );
          })}

        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">

          <ThemeToggle />

          <div className="h-7 w-px bg-slate-200 dark:bg-white/10" />

          {user ? (
            <ProfileDropdown user={user} />
          ) : (
            <AuthButtons />
          )}

        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-all hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/10 dark:text-slate-200 dark:hover:bg-emerald-900/30"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#111B18]/95">

          <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">

            {/* Navigation Links */}
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all ${
                    active
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
                      : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-emerald-400"
                  }`}
                >
                  {link.name}

                  {active && (
                    <span className="size-2 rounded-full bg-emerald-500" />
                  )}
                </Link>
              );
            })}

            <div className="my-4 border-t border-slate-200 dark:border-white/10" />

            {/* Mobile Authentication */}
            {user ? (
              <div className="space-y-3">

                {/* User Information */}
                <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/30">

                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 text-sm font-bold text-white">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                      {user.name}
                    </p>

                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      My Account
                    </p>
                  </div>

                </div>

                {/* Dashboard */}
                <Link
                  href="/dashboard"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-emerald-900/30"
                >
                  <LayoutDashboard size={19} />
                  Dashboard
                </Link>

                {/* Profile */}
                <Link
                  href="/profile"
                  onClick={closeMenu}
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-slate-300 dark:hover:bg-emerald-900/30"
                >
                  <UserRound size={19} />
                  My Profile
                </Link>

                {/* Logout */}
                <div className="border-t border-slate-200 pt-4 dark:border-white/10">
                  <LogoutButton />
                </div>

              </div>
            ) : (
              <div className="flex flex-col gap-3">

                <Link
                  href="/login"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-200 px-5 py-3.5 text-center text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                >
                  Sign in
                </Link>

                <Link
                  href="/register"
                  onClick={closeMenu}
                  className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Get Started

                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

              </div>
            )}

          </div>
        </div>
      )}

    </header>
  );
}