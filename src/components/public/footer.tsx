"use client"

import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-white pb-10">
      <div className="mx-auto px-6 md:px-8">
        
        {/* Rounded dark-green footer box */}
        <div className="bg-[#0078a3] border border-[#0a5a75] rounded-3xl p-8 md:p-14 hover:shadow-[0_16px_40px_rgba(0,50,70,0.25)] transition-all duration-500 relative overflow-hidden">
          
          {/* Subtle glowing highlights */}
          <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-sky-500/10 blur-[100px] pointer-events-none"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-[#e5a93b]/5 blur-[100px] pointer-events-none"></div>
          
          {/* CTA Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-4 items-center pb-10 border-b border-[#0a5a75]/40 relative z-10">
            <h3 className="text-xl md:text-3xl font-medium tracking-tight text-white leading-normal lg:leading-snug max-w-[22ch]">
              Looking for the Right Doctor or Lab Test?
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
              <Link 
                href="/doctors"
                className="inline-flex items-center justify-center rounded-full bg-[#e0f2fe] hover:bg-[#bae6fd] text-[#005c73] font-bold text-xs px-6 py-3 transition-colors duration-300 shadow-sm"
              >
                Browse Doctors
              </Link>
              <Link 
                href="/lab-tests"
                className="inline-flex items-center justify-center rounded-full border border-[#f4f8fa]/30 hover:border-[#f4f8fa] hover:bg-white/5 text-white font-bold text-xs px-6 py-3 transition-all duration-300"
              >
                View Lab Tests
              </Link>
            </div>
          </div>
          
          {/* Sitemap Directories Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-8 py-12 relative z-10">
            
            {/* Column 1: Brand Info */}
            <div className="col-span-2 md:col-span-4 lg:col-span-4 space-y-4">
              <Link href="/" className="inline-block text-white text-sm md:text-base font-bold tracking-tight">
                Evergreen Diagnostic & Polyclinic
              </Link>
              <p className="text-xs text-[#D1E0E3]/80 leading-relaxed font-normal max-w-[32ch]">
                Enquire about doctors and lab tests, check availability, and we'll connect you. Your enquiry is sent to our team and we'll follow up to confirm.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a href="https://instagram.com/evergreen" target="_blank" rel="noopener noreferrer" className="text-[#D1E0E3]/60 hover:text-white transition-colors" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com/evergreen" target="_blank" rel="noopener noreferrer" className="text-[#D1E0E3]/60 hover:text-white transition-colors" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://linkedin.com/company/evergreen" target="_blank" rel="noopener noreferrer" className="text-[#D1E0E3]/60 hover:text-white transition-colors" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="https://x.com/evergreen" target="_blank" rel="noopener noreferrer" className="text-[#D1E0E3]/60 hover:text-white transition-colors" aria-label="X / Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"/><path d="M4 20l6.768 -6.768m2.46 -2.46L20 4"/></svg>
                </a>
              </div>
            </div>
            
            {/* Column 2: Company */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-[#f4f8fa] text-xs font-bold uppercase tracking-wider">Company</h4>
              <ul className="space-y-2.5">
                <li><Link href="/about" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/terms" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
            
            {/* Column 3: For Patients */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-[#f4f8fa] text-xs font-bold uppercase tracking-wider">For Patients</h4>
              <ul className="space-y-2.5">
                <li><Link href="/doctors" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Find a Doctor</Link></li>
                <li><Link href="/lab-tests" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Lab Tests</Link></li>
                <li><Link href="/tests" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Health Packages</Link></li>
                <li><Link href="/help" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">How Enquiries Work</Link></li>
              </ul>
            </div>

            {/* Column 4: For Providers */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-[#f4f8fa] text-xs font-bold uppercase tracking-wider">For Providers</h4>
              <ul className="space-y-2.5">
                <li><Link href="/contact" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">List Your Practice</Link></li>
                <li><Link href="/contact" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Partner With Us</Link></li>
              </ul>
            </div>
            
            {/* Column 5: Support */}
            <div className="col-span-1 md:col-span-1 lg:col-span-2 space-y-4">
              <h4 className="text-[#f4f8fa] text-xs font-bold uppercase tracking-wider">Support</h4>
              <ul className="space-y-2.5">
                <li><Link href="/contact" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Contact Us</Link></li>
                <li><Link href="/help" className="text-xs text-[#D1E0E3]/75 hover:text-white transition-colors">Help &amp; FAQ</Link></li>
              </ul>
            </div>
            
          </div>
          
          {/* Bottom copyright/legal row */}
          <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-[#0a5a75]/40 text-[#D1E0E3]/40 text-[10px] md:text-xs relative z-10 gap-4">
            <span>&copy; Evergreen Diagnostic & Polyclinic {new Date().getFullYear()}</span>
          </div>
          
        </div>
      </div>
    </footer>
  )
}