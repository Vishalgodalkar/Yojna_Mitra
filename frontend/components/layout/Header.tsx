"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, Sprout, LogOut, User, LayoutDashboard, BookOpen } from "lucide-react";
import { clsx } from "clsx";
import { clearAuth, isLoggedIn } from "@/lib/auth";
import toast from "react-hot-toast";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/schemes", label: "Schemes" },
  { href: "/dashboard", label: "Dashboard", authOnly: true },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const loggedIn = isLoggedIn();

  function logout() {
    clearAuth();
    toast.success("Logged out successfully");
    router.push("/login");
  }

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl shrink-0">
          <Sprout className="w-6 h-6" />
          AgriScheme
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            if (link.authOnly && !loggedIn) return null;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-semibold transition-colors",
                  active
                    ? "bg-primary-50 text-primary"
                    : "text-gray-600 hover:text-primary hover:bg-gray-50"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop auth */}
        <div className="hidden md:flex items-center gap-2">
          {loggedIn ? (
            <>
              <Link
                href="/profile"
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
              >
                <User className="w-4 h-4" />
                Profile
              </Link>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-white hover:bg-primary-light transition-colors shadow-sm"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => {
              if (link.authOnly && !loggedIn) return null;
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={clsx(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                    active ? "bg-primary-50 text-primary" : "text-gray-600 hover:bg-gray-50"
                  )}
                >
                  {link.href === "/" && <Sprout className="w-4 h-4" />}
                  {link.href === "/schemes" && <BookOpen className="w-4 h-4" />}
                  {link.href === "/dashboard" && <LayoutDashboard className="w-4 h-4" />}
                  {link.label}
                </Link>
              );
            })}
            <div className="border-t border-gray-100 mt-2 pt-2">
              {loggedIn ? (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <User className="w-4 h-4" /> Profile
                  </Link>
                  <button
                    onClick={() => { logout(); setMobileOpen(false); }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </>
              ) : (
                <div className="flex flex-col gap-2 p-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="text-center px-4 py-3 rounded-xl text-sm font-semibold border-2 border-gray-200 text-gray-700 hover:border-primary hover:text-primary transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="text-center px-4 py-3 rounded-xl text-sm font-semibold bg-primary text-white hover:bg-primary-light transition-colors"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
