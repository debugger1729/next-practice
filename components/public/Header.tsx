// components/website/Header.tsx

import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-8">
        <Link
          href="/"
          className="text-3xl font-semibold tracking-tight text-slate-900"
        >
          Elevate
        </Link>

        <nav className="hidden md:flex items-center gap-10">
          <Link
            href="/"
            className="text-[15px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="text-[15px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            About
          </Link>

          <Link
            href="/services"
            className="text-[15px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Services
          </Link>

          <Link
            href="/contact"
            className="text-[15px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-[15px] font-medium text-slate-600 hover:text-slate-900"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-[15px] font-medium text-white transition hover:bg-slate-800"
          >
            Register
          </Link>
        </div>
      </div>
    </header>
  );
}
