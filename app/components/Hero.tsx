"use client";

export default function Hero() {
  return (
    <section className="relative z-10 max-w-4xl sm:pt-20 md:pt-28 text-center mr-auto ml-auto pt-14 pb-12">
      {/* Social proof */}
      <div className="mb-6 flex items-center justify-center gap-4">
        <div className="flex -space-x-3">
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2201bb49-ba9d-4655-9360-c0350107a9fd_320w.jpg" 
            alt="Client 1" 
            className="h-9 w-9 rounded-full ring-2 ring-black/60 object-cover" 
          />
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c1bfea42-f5c9-4b52-974e-36fe36212b17_320w.jpg" 
            alt="Client 2" 
            className="h-9 w-9 rounded-full ring-2 ring-black/60 object-cover" 
          />
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/b6d79211-32f1-430e-96b3-9b4d857c1482_320w.jpg" 
            alt="Client 3" 
            className="h-9 w-9 rounded-full ring-2 ring-black/60 object-cover" 
          />
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bf79840-b7ed-4d8d-acd3-c5f5835a065e_320w.jpg" 
            alt="Client 4" 
            className="h-9 w-9 rounded-full ring-2 ring-black/60 object-cover" 
          />
          <img 
            src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/590efc90-e69f-4f7e-a7c1-e54d0a7fe400_320w.jpg" 
            alt="Client 5" 
            className="h-9 w-9 rounded-full ring-2 ring-black/60 object-cover" 
          />
        </div>
        <div className="flex flex-col items-start">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 fill-white">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"></path>
              </svg>
            ))}
          </div>
          <p className="mt-1 text-xs font-medium text-white/70 font-geist">10,000+ posts analyzed</p>
        </div>
      </div>

      <h1 className="max-w-5xl sm:text-5xl md:text-7xl text-4xl tracking-tighter font-geist mr-auto ml-auto">
        Ready to make your X posts go
        <span className="italic text-white tracking-tight font-instrument-serif" style={{ fontFamily: '"Playfair Display", serif' }}> viral</span>?
      </h1>

      <p className="max-w-2xl sm:text-lg text-base font-normal text-white/70 font-geist mt-6 mr-auto ml-auto">
        Analyze your posts against X&apos;s algorithm, get banger ideas, and discover what makes content go viral. Powered by real algorithm insights.
      </p>

      <div className="flex flex-col gap-3 sm:flex-row mt-8 items-center justify-center">
        <a href="#analyze" className="inline-flex items-center gap-2 shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset] text-base font-medium text-black font-geist bg-emerald-500 rounded-xl pt-3 pr-6 pb-3 pl-6 hover:bg-emerald-400 transition-colors">
          Analyze Your Post
        </a>
        <a href="#tips" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3 text-base font-medium text-white/90 backdrop-blur hover:bg-white/10 font-geist">
          Learn How It Works
        </a>
      </div>
    </section>
  );
}
