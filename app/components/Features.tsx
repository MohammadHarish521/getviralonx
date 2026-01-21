"use client";

import Image from "next/image";

export default function Features() {
  return (
    <section className="relative z-10 max-w-7xl sm:px-6 lg:px-8 mr-auto ml-auto pt-8 pr-4 pb-20 pl-4 bg-black/50 backdrop-blur-sm">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <p className="text-sm font-medium text-white/50 font-geist">What you get</p>
          <h2 className="sm:text-4xl md:text-5xl text-3xl font-normal tracking-tighter font-geist">Features built for viral content</h2>
          <p className="mt-3 text-base text-white/70 font-geist">From algorithm analysis to banger ideas, our tools help you create content that the algorithm actually rewards.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Big feature */}
        <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:col-span-2 md:row-span-2">
          <div className="relative">
            <div className="aspect-video w-full bg-gradient-to-br from-emerald-500/20 via-blue-500/20 to-purple-500/20 relative overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=675&fit=crop&q=80"
                alt="Real-time Analytics Dashboard"
                fill
                className="object-cover opacity-40"
                priority
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300 font-geist">NEW</span>
              <span className="text-xs text-white/60 font-geist">Algorithm Analysis</span>
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl font-medium tracking-tight font-geist">Score your post&apos;s viral potential</h3>
            <p className="mt-2 text-sm sm:text-base text-white/70 font-geist">Get instant feedback on your content. Our algorithm analysis checks hooks, emotional triggers, engagement potential, and more to give you a real viral score.</p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href="#analyze" className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur hover:bg-white/10 font-geist">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                  <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                  <path d="M10 9H8"></path>
                  <path d="M16 13H8"></path>
                  <path d="M16 17H8"></path>
                </svg>
                Try it now
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Banger Ideas */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-medium tracking-tight font-geist flex items-center gap-2">
                Banger Ideas
              </h3>
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300 font-geist">NEW</span>
            </div>
            <p className="mt-2 text-sm text-white/70 font-geist">Copy viral templates and customize them for your niche. Each template is scored for viral potential.</p>
            <div className="mt-4 rounded-lg overflow-hidden border border-white/10 relative aspect-video">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop&q=80"
                alt="Creative Ideas and Brainstorming"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/30 to-pink-500/30"></div>
            </div>
          </div>
        </div>

        {/* Right column: Algorithm Tips */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-medium tracking-tight font-geist flex items-center gap-2">
                Algorithm Tips
              </h3>
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300 font-geist">NEW</span>
            </div>
            <p className="mt-2 text-sm text-white/70 font-geist">Learn what the algorithm actually measures. Understand engagement weights, negative signals, and pro tips.</p>
            <div className="mt-4 rounded-lg overflow-hidden border border-white/10 relative aspect-video">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=450&fit=crop&q=80"
                alt="Algorithm and Data Analysis"
                fill
                className="object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/30 to-cyan-500/30"></div>
            </div>
          </div>
        </div>

        {/* Bottom small: Quick Analysis */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
          <div className="p-5 sm:p-6">
            <h3 className="text-lg font-medium tracking-tight font-geist flex items-center gap-2">
              Quick Analysis
              <span className="ml-2 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-300 font-geist">NEW</span>
            </h3>
            <p className="mt-2 text-sm text-white/70 font-geist">Get instant feedback on your post in seconds. No signup required.</p>
          </div>
        </div>

        {/* Bottom small: Free Forever */}
        <div className="relative overflow-hidden bg-white/5 border-white/10 border rounded-2xl">
          <div className="sm:p-6 pt-5 pr-5 pb-5 pl-5">
            <h3 className="text-lg font-medium tracking-tight font-geist flex items-center gap-2">
              Free Forever
            </h3>
            <p className="mt-2 text-sm text-white/70 font-geist">No credit card required. Analyze unlimited posts and access all features.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
