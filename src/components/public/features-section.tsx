"use client"

import Link from "next/link"
import { ArrowRight } from "@/components/ui/icons"

export function FeaturesSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-[1360px] mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center flex flex-col items-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F2EB] border border-[#EBE7E0] text-[#827D72] text-[10px] font-bold tracking-wider uppercase mb-4">
            Why Choose Us
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 tracking-tight max-w-xl leading-tight">
            Powerful Features to Simplify Your Healthcare
          </h2>
        </div>

        {/* Features Grid */}
        <div className="space-y-6">
          
          {/* Top Row: 3 Small Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Test Booking & Scheduling */}
            <div className="bg-[#FAF8F5] border border-[#F0EDE8] rounded-3xl p-6 md:p-8 flex flex-col justify-between h-[380px] hover:shadow-lg hover:border-[#EBE7E0] transition-all duration-500 group relative overflow-hidden">
              {/* Visual Diagram */}
              <div className="h-36 bg-transparent relative flex items-center justify-center overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Test Tube on the left */}
                  <g transform="translate(35, 15)">
                    {/* Tube Stand/Base */}
                    <rect x="-10" y="60" width="40" height="8" rx="2" fill="#EBE7E0" />
                    <rect x="5" y="10" width="10" height="50" fill="#F0EDE8" opacity="0.5" />
                    
                    {/* Tube glass outline */}
                    <path d="M 0 5 L 20 5 M 4 5 L 4 55 Q 4 65 10 65 Q 16 65 16 55 L 16 5" stroke="#827D72" strokeWidth="2" strokeLinecap="round" />
                    
                    {/* Liquid inside the tube */}
                    <path d="M 5 25 L 15 25 L 15 55 Q 15 63 10 63 Q 5 63 5 55 Z" fill="#527E53" fillOpacity="0.8" className="tube-liquid" />
                    
                    {/* Bubbles in tube */}
                    <circle cx="8" cy="45" r="1.5" fill="white" opacity="0.6" className="bubble bubble-1" />
                    <circle cx="12" cy="35" r="1" fill="white" opacity="0.6" className="bubble bubble-2" />
                    <circle cx="9" cy="53" r="1.2" fill="white" opacity="0.6" className="bubble bubble-3" />
                  </g>

                  {/* Connecting flow line */}
                  <path d="M 65 50 Q 100 30 120 45" stroke="#EBE7E0" strokeWidth="2.5" strokeDasharray="4, 4" fill="none" />
                  <path d="M 65 50 Q 100 30 120 45" stroke="#527E53" strokeWidth="2.5" strokeDasharray="6, 18" fill="none" className="flow-line-booking" />

                  {/* Calendar on the right */}
                  <g transform="translate(125, 20)">
                    {/* Calendar body */}
                    <rect x="0" y="0" width="45" height="50" rx="6" fill="white" stroke="#F0EDE8" strokeWidth="2" />
                    {/* Calendar header bar */}
                    <path d="M 0 6 Q 0 0 6 0 L 39 0 Q 45 0 45 6 L 45 14 L 0 14 Z" fill="#527E53" />
                    {/* Calendar rings */}
                    <rect x="8" y="-4" width="4" height="6" rx="1" fill="#827D72" />
                    <rect x="33" y="-4" width="4" height="6" rx="1" fill="#827D72" />
                    
                    {/* Calendar Grid (dots) */}
                    <circle cx="10" cy="22" r="1.5" fill="#EBE7E0" />
                    <circle cx="18" cy="22" r="1.5" fill="#EBE7E0" />
                    <circle cx="26" cy="22" r="1.5" fill="#EBE7E0" />
                    <circle cx="34" cy="22" r="1.5" fill="#EBE7E0" />
                    
                    <circle cx="10" cy="30" r="1.5" fill="#EBE7E0" />
                    <circle cx="18" cy="30" r="1.5" fill="#EBE7E0" />
                    {/* Selected Date */}
                    <circle cx="26" cy="30" r="4.5" fill="#527E53" className="calendar-selected-bg" />
                    <circle cx="26" cy="30" r="1.5" fill="white" />
                    <circle cx="34" cy="30" r="1.5" fill="#EBE7E0" />

                    <circle cx="10" cy="38" r="1.5" fill="#EBE7E0" />
                    <circle cx="18" cy="38" r="1.5" fill="#EBE7E0" />
                    <circle cx="26" cy="38" r="1.5" fill="#EBE7E0" />
                    <circle cx="34" cy="38" r="1.5" fill="#EBE7E0" />
                  </g>
                </svg>
              </div>

              {/* Text Info */}
              <div className="space-y-2 mt-6">
                <h3 className="text-base font-bold text-neutral-900 group-hover:text-[#527E53] transition-colors duration-300">
                  Test Booking & Scheduling
                </h3>
                <p className="text-xs text-neutral-500/90 leading-relaxed">
                  Book medical tests, choose home sample collection, and schedule lab appointments online.
                </p>
              </div>
            </div>

            {/* Card 2: Real-Time Lab Reports */}
            <div className="bg-[#FAF8F5] border border-[#F0EDE8] rounded-3xl p-6 md:p-8 flex flex-col justify-between h-[380px] hover:shadow-lg hover:border-[#EBE7E0] transition-all duration-500 group relative overflow-hidden">
              {/* Visual Diagram */}
              <div className="h-36 bg-transparent relative flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* DNA Helix on the left representing analysis */}
                  <g transform="translate(30, 10)">
                    <path d="M 5 5 Q 15 20 25 35 T 5 65 T 25 80" stroke="#827D72" strokeWidth="1.5" strokeOpacity="0.3" fill="none" />
                    <path d="M 25 5 Q 15 20 5 35 T 25 65 T 5 80" stroke="#527E53" strokeWidth="1.5" strokeOpacity="0.4" fill="none" />
                    
                    <line x1="9" y1="15" x2="21" y2="15" stroke="#827D72" strokeWidth="1" strokeOpacity="0.5" />
                    <line x1="15" y1="35" x2="15" y2="35" stroke="#827D72" strokeWidth="1" strokeOpacity="0.5" />
                    <line x1="8" y1="55" x2="22" y2="55" stroke="#827D72" strokeWidth="1" strokeOpacity="0.5" />
                    <line x1="18" y1="70" x2="12" y2="70" stroke="#827D72" strokeWidth="1" strokeOpacity="0.5" />

                    <circle cx="9" cy="15" r="2.5" fill="#827D72" className="dna-node" />
                    <circle cx="21" cy="15" r="2.5" fill="#527E53" className="dna-node" />
                    <circle cx="15" cy="35" r="2.5" fill="#527E53" className="dna-node" />
                    <circle cx="8" cy="55" r="2.5" fill="#827D72" className="dna-node" />
                    <circle cx="22" cy="55" r="2.5" fill="#527E53" className="dna-node" />
                  </g>

                  {/* Scanner flow line or pulse */}
                  <path d="M 65 50 L 115 50" stroke="#EBE7E0" strokeWidth="2" strokeDasharray="3, 3" />
                  <path d="M 65 50 L 115 50" stroke="#527E53" strokeWidth="2" strokeDasharray="5, 10" className="flow-line-report" />

                  {/* Report Document on the right */}
                  <g transform="translate(120, 15)">
                    {/* Page background */}
                    <rect x="0" y="0" width="50" height="65" rx="4" fill="white" stroke="#F0EDE8" strokeWidth="2" />
                    
                    {/* Title header indicator */}
                    <rect x="6" y="8" width="22" height="4" rx="1" fill="#827D72" opacity="0.6" />
                    {/* Biohazard/Medical cross symbol icon */}
                    <path d="M 38 6 L 42 6 M 40 4 L 40 8" stroke="#527E53" strokeWidth="1.5" strokeLinecap="round" />
                    
                    {/* Report lines */}
                    <rect x="6" y="18" width="38" height="2" rx="0.5" fill="#EBE7E0" />
                    <rect x="6" y="24" width="38" height="2" rx="0.5" fill="#EBE7E0" />
                    
                    {/* Specific Test Results (like rows) */}
                    <rect x="6" y="32" width="20" height="2.5" rx="0.5" fill="#EBE7E0" />
                    <circle cx="40" cy="33" r="2.5" fill="#527E53" className="report-dot-ok" />

                    <rect x="6" y="40" width="25" height="2.5" rx="0.5" fill="#EBE7E0" />
                    <circle cx="40" cy="41" r="2.5" fill="#527E53" className="report-dot-ok" />
                    
                    <rect x="6" y="48" width="18" height="2.5" rx="0.5" fill="#EBE7E0" />
                    <circle cx="40" cy="49" r="2.5" fill="#527E53" className="report-dot-ok" />

                    {/* Verified Stamp Badge */}
                    <g transform="translate(28, 44) scale(0.7)" className="verified-stamp">
                      <circle cx="10" cy="10" r="9" fill="none" stroke="#527E53" strokeWidth="1.5" strokeDasharray="3, 1" />
                      <path d="M 6 10 L 9 13 L 14 7" stroke="#527E53" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </g>

                    {/* Secure Green scanning overlay */}
                    <line x1="2" y1="5" x2="48" y2="5" stroke="#527E53" strokeWidth="1.5" opacity="0" className="scanner-beam" />
                  </g>
                </svg>
              </div>

              {/* Text Info */}
              <div className="space-y-2 mt-6">
                <h3 className="text-base font-bold text-neutral-900 group-hover:text-[#527E53] transition-colors duration-300">
                  Real-Time Lab Reports
                </h3>
                <p className="text-xs text-neutral-500/90 leading-relaxed">
                  Access your clinical lab results securely as soon as they are processed by our laboratory technicians.
                </p>
              </div>
            </div>

            {/* Card 3: Doctor Consultations */}
            <div className="bg-[#FAF8F5] border border-[#F0EDE8] rounded-3xl p-6 md:p-8 flex flex-col justify-between h-[380px] hover:shadow-lg hover:border-[#EBE7E0] transition-all duration-500 group relative overflow-hidden">
              {/* Visual Diagram */}
              <div className="h-36 bg-transparent relative flex items-center justify-center">
                <svg className="w-full h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Mobile Video Call Frame */}
                  <g transform="translate(75, 10)">
                    {/* Phone Body */}
                    <rect x="0" y="0" width="50" height="80" rx="8" fill="white" stroke="#F0EDE8" strokeWidth="2.5" />
                    {/* Speaker/Camera notch */}
                    <rect x="18" y="4" width="14" height="3" rx="1.5" fill="#EBE7E0" />
                    {/* Home indicator bar */}
                    <rect x="17" y="74" width="16" height="2" rx="1" fill="#EBE7E0" />

                    {/* Screen background */}
                    <rect x="4" y="10" width="42" height="60" rx="4" fill="#FAF8F5" />
                    
                    {/* Doctor Avatar Profile */}
                    <path d="M 8 70 C 8 52, 34 52, 34 70 Z" fill="#827D72" opacity="0.3" />
                    <path d="M 12 70 L 17 56 L 25 64 L 25 70 Z" fill="white" />
                    <path d="M 30 70 L 25 56 L 17 64 L 17 70 Z" fill="white" />
                    
                    {/* Doctor collar green neckwear */}
                    <path d="M 17 56 L 25 56 L 21 62 Z" fill="#527E53" />
                    {/* Doctor Head */}
                    <circle cx="21" cy="42" r="9" fill="#827D72" opacity="0.4" />
                    {/* Stethoscope */}
                    <path d="M 15 48 C 15 54, 27 54, 27 48" stroke="#527E53" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                    <line x1="21" y1="53" x2="21" y2="58" stroke="#527E53" strokeWidth="1.5" />
                    <circle cx="21" cy="60" r="1.5" fill="#527E53" />

                    {/* Call Pulse Signal */}
                    <circle cx="40" cy="16" r="3" fill="#527E53" className="call-live-dot" />
                    <circle cx="40" cy="16" r="6" fill="none" stroke="#527E53" strokeWidth="1" className="call-live-ping" />
                  </g>

                  {/* Chat/Consultation Bubble Left */}
                  <g transform="translate(15, 20)" className="chat-bubble chat-left">
                    <rect x="0" y="0" width="50" height="22" rx="6" fill="#FAF8F5" stroke="#F0EDE8" strokeWidth="1.5" />
                    <path d="M 45 22 L 50 27 L 48 22 Z" fill="#FAF8F5" stroke="#F0EDE8" strokeWidth="1.5" />
                    <path d="M 44 21.5 L 48 21.5" stroke="#FAF8F5" strokeWidth="2" />
                    
                    <circle cx="10" cy="11" r="2.5" fill="#527E53" />
                    <rect x="16" y="9" width="24" height="4" rx="1" fill="#827D72" opacity="0.5" />
                  </g>

                  {/* Chat/Consultation Bubble Right */}
                  <g transform="translate(135, 45)" className="chat-bubble chat-right">
                    <rect x="0" y="0" width="50" height="22" rx="6" fill="#527E53" />
                    <path d="M 5 22 L 0 27 L 2 22 Z" fill="#527E53" />
                    
                    <path d="M 12 11 L 18 14 L 26 8" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <rect x="32" y="9" width="10" height="4" rx="1" fill="white" opacity="0.8" />
                  </g>
                </svg>
              </div>

              {/* Text Info */}
              <div className="space-y-2 mt-6">
                <h3 className="text-base font-bold text-neutral-900 group-hover:text-[#527E53] transition-colors duration-300">
                  Doctor Consultations
                </h3>
                <p className="text-xs text-neutral-500/90 leading-relaxed">
                  Connect with certified healthcare specialists online or book in-person clinical consultations easily.
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Row: 2 Wide Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 4: Online Bills & Invoicing */}
            <div className="bg-[#22382E] border border-[#2D4A3D] rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-auto md:h-[380px] hover:shadow-[0_12px_30px_rgba(34,56,46,0.35)] hover:border-[#3D6452] transition-all duration-500 group relative overflow-hidden">
              {/* Text side */}
              <div className="space-y-3 md:col-span-5">
                <h3 className="text-lg font-bold text-[#FAF8F5] group-hover:text-[#A9DFBF] transition-colors duration-300">
                  Online Bills & Smart Invoicing
                </h3>
                <p className="text-xs text-[#D1DDD3]/90 leading-relaxed">
                  View diagnostic bill breakdowns, track insurance claims status, and pay securely online.
                </p>
              </div>

              {/* Graphic side */}
              <div className="md:col-span-7 w-full h-[260px] flex items-center justify-center relative overflow-hidden">
                <svg className="w-full max-w-[460px] h-full" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="card-grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#3D6452" />
                      <stop offset="50%" stopColor="#2D4A3D" />
                      <stop offset="100%" stopColor="#1F352A" />
                    </linearGradient>
                    <filter id="invoice-shadow" x="-10%" y="-10%" width="120%" height="120%">
                      <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#0A120E" floodOpacity="0.25" />
                    </filter>
                  </defs>

                  {/* Left Side: Invoice Document */}
                  <g transform="translate(15, 12)">
                    <g className="invoice-doc">
                      {/* Invoice paper background */}
                      <rect x="0" y="0" width="80" height="76" rx="6" fill="#FAF8F5" filter="url(#invoice-shadow)" />
                      
                      {/* Medical cross/logo */}
                      <circle cx="12" cy="14" r="3.2" fill="#527E53" />
                      <path d="M 12 11.5 L 12 16.5 M 9.5 14 L 14.5 14" stroke="white" strokeWidth="0.8" />
                      
                      {/* Header Text */}
                      <text x="18" y="16" fill="#22382E" fontSize="5.5" fontWeight="900" fontFamily="sans-serif" letterSpacing="0.4">INVOICE</text>
                      
                      {/* Barcode representation */}
                      <g opacity="0.6">
                        <rect x="62" y="11" width="1" height="6" fill="#827D72" />
                        <rect x="64" y="11" width="2" height="6" fill="#827D72" />
                        <rect x="67" y="11" width="0.8" height="6" fill="#827D72" />
                        <rect x="69" y="11" width="1.5" height="6" fill="#827D72" />
                        <rect x="71" y="11" width="0.8" height="6" fill="#827D72" />
                        <rect x="73" y="11" width="1.2" height="6" fill="#827D72" />
                      </g>

                      {/* Header divider */}
                      <line x1="8" y1="22" x2="72" y2="22" stroke="#EBE7E0" strokeWidth="0.8" />

                      {/* Line Item 1: Blood Panel */}
                      <text x="8" y="32" fill="#827D72" fontSize="4" fontWeight="bold" fontFamily="sans-serif">Lab Diagnostics</text>
                      <text x="72" y="32" fill="#22382E" fontSize="4" fontWeight="bold" textAnchor="end" fontFamily="sans-serif">$120.00</text>

                      {/* Line Item 2: Insurance Claim */}
                      <text x="8" y="42" fill="#527E53" fontSize="3.8" fontWeight="extrabold" fontFamily="sans-serif">Insurance Claim</text>
                      <text x="72" y="42" fill="#527E53" fontSize="3.8" fontWeight="extrabold" textAnchor="end" fontFamily="sans-serif">-$100.00</text>

                      {/* Dashed divider */}
                      <line x1="8" y1="48" x2="72" y2="48" stroke="#EBE7E0" strokeWidth="0.6" strokeDasharray="1.5, 1" />

                      {/* Total Due */}
                      <text x="8" y="56" fill="#22382E" fontSize="4.5" fontWeight="950" fontFamily="sans-serif">Total Due</text>
                      <text x="72" y="56" fill="#22382E" fontSize="4.5" fontWeight="950" textAnchor="end" fontFamily="sans-serif">$20.00</text>

                      {/* PAID Stamp overlay */}
                      <g transform="translate(40, 42)">
                        <g className="invoice-paid-stamp">
                          <rect x="-18" y="-7" width="36" height="14" rx="2.5" fill="none" stroke="#527E53" strokeWidth="1.5" />
                          <text x="0" y="3.5" fill="#527E53" fontSize="7.2" fontWeight="950" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.8">PAID</text>
                        </g>
                      </g>
                    </g>
                  </g>

                  {/* Right Side: Credit Card */}
                  <g transform="translate(110, 16)">
                    <g className="credit-card">
                      <rect x="0" y="0" width="75" height="46" rx="5" fill="url(#card-grad)" filter="url(#invoice-shadow)" />
                      {/* Gold Chip */}
                      <rect x="8" y="8" width="10" height="8" rx="1.5" fill="#A9DFBF" fillOpacity="0.4" stroke="#FAF8F5" strokeWidth="0.5" strokeOpacity="0.5" />
                      
                      {/* Logo Details */}
                      <circle cx="60" cy="12" r="4.5" fill="#A9DFBF" fillOpacity="0.45" />
                      <circle cx="65" cy="12" r="4.5" fill="#FAF8F5" fillOpacity="0.3" />

                      {/* Card Number dots */}
                      <text x="8" y="27" fill="#FAF8F5" fillOpacity="0.75" fontSize="4.2" fontWeight="bold" fontFamily="monospace" letterSpacing="0.8">•••• •••• •••• 4321</text>
                      
                      {/* Exp / Visa styling */}
                      <text x="8" y="38" fill="#FAF8F5" fillOpacity="0.4" fontSize="3" fontWeight="bold" fontFamily="sans-serif">VAL THRU</text>
                      <text x="23" y="38" fill="#FAF8F5" fillOpacity="0.6" fontSize="3" fontWeight="bold" fontFamily="sans-serif">12/29</text>
                      <text x="67" y="38" fill="#FAF8F5" fillOpacity="0.55" fontSize="3.5" fontWeight="black" fontFamily="sans-serif" fontStyle="italic" textAnchor="end">VISA</text>
                    </g>
                  </g>

                  {/* Payment Button */}
                  <g transform="translate(110, 68)">
                    <g className="pay-button">
                      <rect x="0" y="0" width="75" height="20" rx="5" className="pay-button-bg" />
                      
                      {/* Text 1: Pay Securely */}
                      <text x="37.5" y="12" fill="#22382E" fontSize="4.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" className="btn-txt-pay" letterSpacing="0.2">PAY SECURELY</text>
                      
                      {/* Text 2: Processing */}
                      <text x="37.5" y="12" fill="#FAF8F5" fontSize="4.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" className="btn-txt-proc" letterSpacing="0.2">PROCESSING...</text>
                      
                      {/* Text 3: Success */}
                      <g className="btn-txt-succ">
                        <circle cx="21" cy="9.5" r="4.5" fill="white" />
                        <path d="M 18.5 9.5 L 20 11 L 23.5 7.5" stroke="#527E53" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                        <text x="49" y="11.5" fill="white" fontSize="4.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" letterSpacing="0.2">SUCCESS</text>
                      </g>
                    </g>
                  </g>
                </svg>
              </div>
            </div>

            {/* Card 5: Live Queue Management */}
            <div className="bg-[#FAF8F5] border border-[#F0EDE8] rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-auto md:h-[380px] hover:shadow-lg hover:border-[#EBE7E0] transition-all duration-500 group relative overflow-hidden">
              {/* Graphic side (rendered first on desktop) */}
              <div className="md:col-span-7 w-full h-[260px] flex items-center justify-center relative overflow-hidden order-2 md:order-1">
                <svg className="w-full max-w-[480px] h-full" viewBox="0 0 200 88" fill="none" xmlns="http://www.w3.org/2000/svg">
                  
                  {/* Left Column: Waiting Queue List */}
                  <g transform="translate(6, 10)">
                    {/* Header for list */}
                    <text x="0" y="8" fill="#827D72" fillOpacity="0.8" fontSize="6" fontWeight="bold" letterSpacing="0.8" fontFamily="sans-serif">WAITING LIST</text>
                    
                    {/* Queue Card 1 (T-106: ~5m wait) */}
                    <g transform="translate(0, 14)">
                      <g className="queue-card-1">
                        <rect x="0" y="0" width="46" height="18" rx="4" fill="white" stroke="#EBE7E0" strokeWidth="1" className="shadow-sm" />
                        <circle cx="6" cy="9" r="1.5" fill="#827D72" fillOpacity="0.6" />
                        <text x="12" y="11.5" fill="#22382E" fontSize="7" fontWeight="bold" fontFamily="sans-serif">T-106</text>
                        {/* Time badge */}
                        <rect x="28" y="5" width="14" height="8" rx="2" fill="#F5F2EB" />
                        <text x="35" y="11" fill="#827D72" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">~5m</text>
                      </g>
                    </g>
                    
                    {/* Queue Card 2 (T-107: ~10m wait) */}
                    <g transform="translate(0, 36)">
                      <g className="queue-card-2">
                        <rect x="0" y="0" width="46" height="18" rx="4" fill="white" stroke="#F0EDE8" strokeWidth="1" />
                        <circle cx="6" cy="9" r="1.5" fill="#827D72" fillOpacity="0.4" />
                        <text x="12" y="11.5" fill="#827D72" fontSize="7" fontWeight="bold" fontFamily="sans-serif">T-107</text>
                        {/* Time badge */}
                        <rect x="28" y="5" width="14" height="8" rx="2" fill="#F5F2EB" />
                        <text x="35" y="11" fill="#827D72" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">~10m</text>
                      </g>
                    </g>
                    
                    {/* Queue Card 3 (T-108: ~15m wait) */}
                    <g transform="translate(0, 58)">
                      <g className="queue-card-3">
                        <rect x="0" y="0" width="46" height="18" rx="4" fill="white" stroke="#F0EDE8" strokeWidth="1" opacity="0.75" />
                        <circle cx="6" cy="9" r="1.5" fill="#827D72" fillOpacity="0.3" />
                        <text x="12" y="11.5" fill="#827D72" fontSize="7" fontWeight="bold" fillOpacity="0.7" fontFamily="sans-serif">T-108</text>
                        {/* Time badge */}
                        <rect x="28" y="5" width="14" height="8" rx="2" fill="#F5F2EB" opacity="0.75" />
                        <text x="35" y="11" fill="#827D72" fontSize="4.5" fontWeight="bold" textAnchor="middle" fillOpacity="0.75" fontFamily="sans-serif">~15m</text>
                      </g>
                    </g>
                  </g>

                  {/* Flow line 1 (Waiting list to Hot Seat) */}
                  <path d="M 54 36 Q 62 36 68 40" stroke="#EBE7E0" strokeWidth="1" strokeDasharray="3, 3" fill="none" />
                  <path d="M 54 36 Q 62 36 68 40" stroke="#527E53" strokeWidth="1" strokeDasharray="5, 10" fill="none" className="flow-queue-line-1" />

                  {/* Middle Column: Hot Seat */}
                  <g transform="translate(68, 10)" className="hot-seat-container">
                    {/* Header */}
                    <text x="27" y="8" fill="#527E53" fillOpacity="0.9" fontSize="6" fontWeight="bold" letterSpacing="0.8" textAnchor="middle" fontFamily="sans-serif">HOT SEAT</text>
                    
                    {/* Hot Seat Card */}
                    <rect x="0" y="14" width="54" height="62" rx="6" fill="#FAF8F5" stroke="#527E53" strokeWidth="1.2" className="shadow-sm" />
                    
                    {/* Armchair Graphic */}
                    <g transform="translate(11, 32)">
                      {/* Chair Pedestal/Legs */}
                      <path d="M 16 22 L 16 28 M 8 28 L 24 28" stroke="#827D72" strokeWidth="1.2" strokeLinecap="round" />
                      {/* Armrests */}
                      <path d="M 4 14 Q 4 20 8 20 M 28 14 Q 28 20 24 20" stroke="#827D72" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                      {/* Backrest */}
                      <path d="M 8 12 C 8 4, 24 4, 24 12 Z" fill="white" stroke="#827D72" strokeWidth="1.2" />
                      {/* Seat Cushion */}
                      <path d="M 6 15 C 6 12, 26 12, 26 15 L 24 21 C 24 21, 8 21, 8 21 Z" fill="#E6F4EA" stroke="#527E53" strokeWidth="1.2" />
                    </g>

                    {/* Token T-105 sitting/hovering on chair */}
                    <g transform="translate(13, 20)">
                      <g className="hot-seat-token">
                        <rect x="0" y="0" width="28" height="12" rx="3.5" fill="#527E53" />
                        <text x="14" y="8.5" fill="white" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">T-105</text>
                      </g>
                    </g>
                    
                    {/* Next/On-Deck Badge */}
                    <g transform="translate(15, 64)">
                      <rect x="0" y="0" width="24" height="7" rx="2" fill="#E6F4EA" />
                      <text x="12" y="5.5" fill="#527E53" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ON DECK</text>
                    </g>

                    {/* Glow pulse around the token */}
                    <circle cx="27" cy="26" r="16" fill="none" stroke="#527E53" strokeWidth="0.8" className="hot-seat-ping" />
                  </g>

                  {/* Flow line 2 (Hot Seat to Serving Kiosk) */}
                  <path d="M 124 45 Q 130 32 136 32" stroke="#EBE7E0" strokeWidth="1" strokeDasharray="3, 3" fill="none" />
                  <path d="M 124 45 Q 130 32 136 32" stroke="#527E53" strokeWidth="1" strokeDasharray="5, 10" fill="none" className="flow-queue-line-2" />

                  {/* Right Column: Serving Kiosk Display */}
                  <g transform="translate(136, 10)" className="serving-kiosk">
                    {/* Header */}
                    <text x="29" y="8" fill="#827D72" fillOpacity="0.8" fontSize="6" fontWeight="bold" letterSpacing="0.8" textAnchor="middle" fontFamily="sans-serif">NOW SERVING</text>
                    
                    {/* Kiosk Board Outline */}
                    <rect x="0" y="14" width="58" height="62" rx="6" fill="white" stroke="#EBE7E0" strokeWidth="1.2" className="shadow-md" />
                    
                    {/* Kiosk Screen Header */}
                    <path d="M 0 19 Q 0 14 5 14 L 53 14 Q 58 14 58 19 L 58 27 L 0 27 Z" fill="#22382E" />
                    <text x="29" y="22" fill="#FAF8F5" fontSize="5.5" fontWeight="extrabold" textAnchor="middle" letterSpacing="0.4" fontFamily="sans-serif">CABIN 01</text>
                    
                    {/* Serving Token Number */}
                    <text x="29" y="49" fill="#527E53" fontSize="13" fontWeight="900" textAnchor="middle" fontFamily="sans-serif" className="serving-token-text">T-104</text>
                    
                    {/* Active Status Badge */}
                    <rect x="15" y="56" width="28" height="8" rx="2" fill="#FAF8F5" stroke="#F0EDE8" strokeWidth="0.8" />
                    <circle cx="20" cy="60" r="1.5" fill="#527E53" className="serving-live-dot" />
                    <text x="32" y="62" fill="#827D72" fontSize="4.5" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ACTIVE</text>

                    {/* Active Live Status Pulse */}
                    <circle cx="51" cy="20.5" r="1.2" fill="#A9DFBF" className="serving-live-dot" />
                    <circle cx="51" cy="20.5" r="3" fill="none" stroke="#A9DFBF" strokeWidth="0.6" className="serving-live-ping" />
                  </g>
                  
                </svg>
              </div>

              {/* Text side (rendered second on desktop, first on mobile) */}
              <div className="space-y-3 md:col-span-5 order-1 md:order-2 md:pl-4">
                <h3 className="text-lg font-bold text-neutral-900 group-hover:text-[#527E53] transition-colors duration-300">
                  Live Queue Management
                </h3>
                <p className="text-xs text-neutral-500/90 leading-relaxed">
                  Track your queue status in real time. Transition to our priority Hot Seat when you're next, and walk in seamlessly as soon as you are called.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
      
      {/* Scope specific styling for advanced micro-interactions */}
      <style dangerouslySetInnerHTML={{ __html: `
        /* Card 1: Test Booking & Scheduling */
        @keyframes bubbleUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          50% { opacity: 0.8; }
          100% { transform: translateY(-25px) scale(0.6); opacity: 0; }
        }
        .bubble {
          transform-box: fill-box;
          transform-origin: center;
        }
        .bubble-1 {
          animation: bubbleUp 2s infinite ease-in;
        }
        .bubble-2 {
          animation: bubbleUp 2.3s infinite ease-in;
          animation-delay: 0.6s;
        }
        .bubble-3 {
          animation: bubbleUp 1.7s infinite ease-in;
          animation-delay: 1.2s;
        }

        @keyframes flowBooking {
          0% { stroke-dashoffset: 24; }
          100% { stroke-dashoffset: 0; }
        }
        .flow-line-booking {
          animation: flowBooking 1.5s linear infinite;
        }

        @keyframes datePulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.15); fill: #3D5A3E; }
          100% { transform: scale(1); }
        }
        .calendar-selected-bg {
          transform-box: fill-box;
          transform-origin: center;
          animation: datePulse 1.8s infinite ease-in-out;
        }

        /* Card 2: Real-Time Lab Reports */
        @keyframes dnaDance {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .dna-node {
          transform-box: fill-box;
          transform-origin: center;
        }
        .dna-node:nth-child(odd) {
          animation: dnaDance 2s infinite ease-in-out;
        }
        .dna-node:nth-child(even) {
          animation: dnaDance 2s infinite ease-in-out;
          animation-delay: 1s;
        }

        @keyframes scanEffect {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(55px); opacity: 0; }
        }
        .scanner-beam {
          transform-box: fill-box;
          transform-origin: center top;
          animation: scanEffect 2.5s infinite ease-in-out;
        }

        @keyframes stampRevealLoop {
          0%, 30% { transform: scale(0) rotate(-45deg); opacity: 0; }
          40% { transform: scale(1.1) rotate(5deg); opacity: 1; }
          45%, 100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        .verified-stamp {
          transform-box: fill-box;
          transform-origin: center;
          animation: stampRevealLoop 4s infinite ease-out;
        }

        /* Card 3: Doctor Consultations */
        @keyframes livePulse {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .call-live-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: livePulse 2s infinite ease-out;
        }

        @keyframes floatChatLeft {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes floatChatRight {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(3px); }
        }
        .chat-left {
          transform-box: fill-box;
          transform-origin: center;
          animation: floatChatLeft 3s infinite ease-in-out;
        }
        .chat-right {
          transform-box: fill-box;
          transform-origin: center;
          animation: floatChatRight 3s infinite ease-in-out;
        }

        /* Card 4: Online Bills & Invoicing */
        @keyframes invoiceSlide {
          0%, 5% { opacity: 0; transform: translateY(8px); }
          15%, 85% { opacity: 1; transform: translateY(0); }
          95%, 100% { opacity: 0; transform: translateY(8px); }
        }
        .invoice-doc {
          transform-box: fill-box;
          transform-origin: center;
          animation: invoiceSlide 6s infinite cubic-bezier(0.25, 1, 0.5, 1);
        }

        @keyframes cardFloat {
          0%, 8% { opacity: 0; transform: translateY(8px) rotate(2deg); }
          18%, 85% { opacity: 1; transform: translateY(0) rotate(-3deg); }
          95%, 100% { opacity: 0; transform: translateY(8px) rotate(2deg); }
        }
        .credit-card {
          transform-box: fill-box;
          transform-origin: center;
          animation: cardFloat 6s infinite cubic-bezier(0.25, 1, 0.5, 1);
        }

        @keyframes payButtonState {
          0%, 8% { opacity: 0; transform: translateY(4px); fill: #A9DFBF; }
          18%, 28% { opacity: 1; transform: translateY(0); fill: #A9DFBF; }
          30% { transform: translateY(0) scale(0.95); fill: #A9DFBF; }
          32%, 52% { transform: translateY(0) scale(1); fill: #2D4A3D; }
          55%, 85% { fill: #527E53; }
          95%, 100% { opacity: 0; transform: translateY(4px); }
        }
        .pay-button {
          transform-box: fill-box;
          transform-origin: center;
          animation: payButtonState 6s infinite cubic-bezier(0.25, 1, 0.5, 1);
        }
        .pay-button-bg {
          fill: inherit;
          transition: fill 0.3s ease;
        }

        /* Text Layer Visibility animations */
        @keyframes btnTxtPayLoop {
          0%, 28% { opacity: 1; }
          30%, 100% { opacity: 0; }
        }
        .btn-txt-pay {
          animation: btnTxtPayLoop 6s infinite linear;
        }

        @keyframes btnTxtProcLoop {
          0%, 30% { opacity: 0; }
          32%, 52% { opacity: 1; }
          54%, 100% { opacity: 0; }
        }
        .btn-txt-proc {
          animation: btnTxtProcLoop 6s infinite linear;
        }

        @keyframes btnTxtSuccLoop {
          0%, 52% { opacity: 0; }
          55%, 85% { opacity: 1; }
          90%, 100% { opacity: 0; }
        }
        .btn-txt-succ {
          animation: btnTxtSuccLoop 6s infinite linear;
        }

        @keyframes stampSlam {
          0%, 54% { opacity: 0; transform: scale(3) rotate(-20deg); }
          55% { opacity: 1; transform: scale(1) rotate(-8deg); }
          58% { transform: scale(1.15) rotate(-8deg); }
          61%, 85% { opacity: 1; transform: scale(1) rotate(-8deg); }
          95%, 100% { opacity: 0; }
        }
        .invoice-paid-stamp {
          transform-box: fill-box;
          transform-origin: center;
          opacity: 0;
          animation: stampSlam 6s infinite cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        /* Card 5: Queue System */
        @keyframes flowQueue1 {
          0% { stroke-dashoffset: 15; }
          100% { stroke-dashoffset: 0; }
        }
        .flow-queue-line-1 {
          animation: flowQueue1 1.5s linear infinite;
        }

        @keyframes flowQueue2 {
          0% { stroke-dashoffset: 15; }
          100% { stroke-dashoffset: 0; }
        }
        .flow-queue-line-2 {
          animation: flowQueue2 1.5s linear infinite;
        }

        @keyframes hotSeatPulse {
          0% { transform: scale(0.95); opacity: 0.2; }
          50% { transform: scale(1.15); opacity: 0.6; }
          100% { transform: scale(0.95); opacity: 0.2; }
        }
        .hot-seat-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: hotSeatPulse 2.5s infinite ease-in-out;
        }

        @keyframes tokenFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1.5px); }
        }
        .hot-seat-token {
          animation: tokenFloat 2.5s infinite ease-in-out;
        }

        @keyframes hotSeatGlow {
          0%, 100% { filter: drop-shadow(0 2px 4px rgba(82, 126, 83, 0.04)); }
          50% { filter: drop-shadow(0 4px 8px rgba(82, 126, 83, 0.12)); }
        }
        .hot-seat-container {
          animation: hotSeatGlow 4s infinite ease-in-out;
        }

        @keyframes pulseServingLive {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        .serving-live-ping {
          transform-box: fill-box;
          transform-origin: center;
          animation: pulseServingLive 2s infinite ease-out;
        }

        @keyframes servingKioskGlow {
          0%, 100% { filter: drop-shadow(0 2px 4px rgba(82, 126, 83, 0.05)); }
          50% { filter: drop-shadow(0 4px 10px rgba(82, 126, 83, 0.15)); }
        }
        .serving-kiosk {
          animation: servingKioskGlow 4s infinite ease-in-out;
        }

        @keyframes queueCardBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-1.5px); }
        }
        .queue-card-1 {
          animation: queueCardBounce 4s infinite ease-in-out;
        }
        .queue-card-2 {
          animation: queueCardBounce 4s infinite ease-in-out;
          animation-delay: 1.3s;
        }
        .queue-card-3 {
          animation: queueCardBounce 4s infinite ease-in-out;
          animation-delay: 2.6s;
        }

        @keyframes activeTokenGlow {
          0%, 100% { fill: #527E53; opacity: 1; }
          50% { fill: #6AA56C; opacity: 0.85; }
        }
        .serving-token-text {
          animation: activeTokenGlow 2s infinite ease-in-out;
        }
      `}} />
    </section>
  )
}
