"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="mt-6 flex items-center justify-between">
          <Link href="#" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 backdrop-blur">
            <span className="inline-flex h-8 w-8 items-center justify-center bg-emerald-500 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M20.341 6.484A10 10 0 0 1 10.266 21.85"></path>
                <path d="M3.659 17.516A10 10 0 0 1 13.74 2.152"></path>
                <circle cx="12" cy="12" r="3"></circle>
                <circle cx="19" cy="5" r="2"></circle>
                <circle cx="5" cy="19" r="2"></circle>
              </svg>
            </span>
            <span className="text-base font-medium tracking-tighter font-geist">ViralX</span>
          </Link>

          <div className="hidden md:flex items-center">
            <Link href="#analyze" className="inline-flex items-center gap-2 text-sm font-medium text-black font-geist bg-emerald-500 rounded-lg pt-2 pr-3 pb-2 pl-3 hover:bg-emerald-400 transition-colors">
              Get Started
            </Link>
          </div>

          <Link href="#analyze" className="md:hidden inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium backdrop-blur font-geist">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="M4 12h16"></path>
              <path d="M4 18h16"></path>
              <path d="M4 6h16"></path>
            </svg>
            Menu
          </Link>
        </nav>
      </div>
    </header>
  );
}
