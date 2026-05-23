"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-white pb-10">
      <div className="mx-auto px-6 md:px-8">
        
        {/* Rounded dark-green footer box */}
        <div className="bg-[#22382E] border border-[#2D4A3D] rounded-3xl p-8 md:p-14 hover:shadow-[0_16px_40px_rgba(34,56,46,0.25)] transition-all duration-500 relative overflow-hidden">
          
          {/* Subtle glowing highlights */}
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#C4F853]/5 blur-[100px] pointer-events-none"></div>
          
          {/* CTA Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4 items-center pb-10 border-b border-[#2D4A3D]/40 relative z-10">
            <h3 className="text-xl md:text-3xl font-medium tracking-tight text-white leading-normal lg:leading-snug max-w-[22ch]">
              Ready to Transform Your Diagnostic Operations?
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
              <Link 
                href="#" 
                className="inline-flex items-center justify-center rounded-full bg-[#E2F7EB] hover:bg-[#d5f4e1] text-[#0A3A2E] font-bold text-xs px-6 py-3 transition-colors duration-300 shadow-sm"
              >
                Start your trial for free
              </Link>
              <Link 
                href="#" 
                className="inline-flex items-center justify-center rounded-full border border-[#FAF8F5]/30 hover:border-[#FAF8F5] hover:bg-white/5 text-white font-bold text-xs px-6 py-3 transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          </div>
          
          {/* Sitemap Directories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 py-12 relative z-10">
            
            {/* Column 1: Brand Info */}
            <div className="col-span-2 md:col-span-4 lg:col-span-4 space-y-4">
              <Link href="/" className="inline-block text-white text-lg font-bold tracking-tight">
                Evergreen
              </Link>
              <p className="text-xs text-[#D1DDD3]/80 leading-relaxed font-normal max-w-[32ch]">
                From task assignments to real-time updates, manage your lab&apos;s productivity seamlessly and deliver report slots faster.
              </p>
            </div>
            
            {/* Column 2: About Us */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 lg:col-start-7 space-y-4">
              <h4 className="text-[#FAF8F5] text-xs font-bold uppercase tracking-wider">About Us</h4>
              <ul className="space-y-2.5">
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Our Story</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Resources</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Our Brands</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Articles</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Partners</Link></li>
              </ul>
            </div>
            
            {/* Column 3: Resources */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-[#FAF8F5] text-xs font-bold uppercase tracking-wider">Resources</h4>
              <ul className="space-y-2.5">
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Solutions</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Talk to Sales</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Integrations</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Docs</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Member Sign In</Link></li>
              </ul>
            </div>
            
            {/* Column 4: Solutions */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-[#FAF8F5] text-xs font-bold uppercase tracking-wider">Solutions</h4>
              <ul className="space-y-2.5">
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Help</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">How It Works</Link></li>
                <li><Link href="#" className="text-xs text-[#D1DDD3]/75 hover:text-white transition-colors">Member Sign In</Link></li>
              </ul>
            </div>
            
          </div>
          
          {/* Bottom copyright/legal row */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-[#2D4A3D]/40 text-[#D1DDD3]/40 text-[10px] md:text-xs relative z-10 gap-4">
            <span>&copy; Evergreen {new Date().getFullYear()}</span>
            <div className="flex items-center gap-6">
              <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  )
}
