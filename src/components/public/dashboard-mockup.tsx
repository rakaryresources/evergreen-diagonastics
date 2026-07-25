"use client"

import React from "react"
import { Search, Bell, Settings, Globe, CheckCircle2, ChevronRight, BarChart3, TrendingUp, Layers, Compass, Mail, Calendar, MessageSquare, ListTodo, ChevronDown } from "@/components/ui/icons"

export function DashboardMockup() {
  return (
    <div className="w-full bg-white rounded-2xl border border-neutral-200/80 shadow-2xl overflow-hidden flex flex-col md:flex-row h-[550px] md:h-[620px] text-neutral-800 text-xs select-none">
      {/* Sidebar */}
      <aside className="w-full md:w-56 bg-neutral-50/80 border-r border-neutral-100 p-4 flex flex-col justify-between flex-shrink-0">
        <div className="space-y-6">
          {/* Mock Brand Header */}
          <div className="flex items-center gap-2 px-2">
            <div className="w-5 h-5 rounded-md bg-emerald-600 flex items-center justify-center text-[10px] text-white font-bold">
              E
            </div>
            <span className="font-bold text-neutral-900 tracking-tight text-sm">Evergreen Diagnostic & Polyclinic</span>
            <span className="bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded text-[8px] uppercase tracking-wider ml-auto">
              v2.0
            </span>
          </div>

          {/* Dashboards Navigation */}
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2.5 mb-1.5">
              Dashboards
            </div>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors text-left cursor-pointer">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>E-commerce Dashboard</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors text-left cursor-pointer">
              <Layers className="h-3.5 w-3.5" />
              <span>App Dashboard</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg bg-emerald-600/10 text-emerald-800 font-semibold text-left cursor-pointer">
              <BarChart3 className="h-3.5 w-3.5 text-emerald-700" />
              <span>Marketing Dashboard</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors text-left cursor-pointer">
              <Compass className="h-3.5 w-3.5" />
              <span>Finance Dashboard</span>
            </button>
          </div>

          {/* Apps Navigation */}
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider px-2.5 mb-1.5">
              Applications
            </div>
            <button className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5" />
                <span>Mail Application</span>
              </div>
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors text-left cursor-pointer">
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Chat Application</span>
            </button>
            <button className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors text-left cursor-pointer">
              <Calendar className="h-3.5 w-3.5" />
              <span>Calendar</span>
            </button>
            <button className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100/50 transition-colors cursor-pointer">
              <div className="flex items-center gap-2.5">
                <ListTodo className="h-3.5 w-3.5" />
                <span>Task Application</span>
              </div>
              <span className="bg-red-500 text-white font-bold px-1.5 py-0.2 rounded-full text-[8px] leading-tight">
                NEW
              </span>
            </button>
          </div>
        </div>

        {/* User Card */}
        <div className="border-t border-neutral-150 pt-3 flex items-center gap-2.5 px-2">
          <div className="w-7 h-7 rounded-full bg-neutral-200 overflow-hidden flex-shrink-0 flex items-center justify-center font-bold text-neutral-700">
            JD
          </div>
          <div className="overflow-hidden">
            <div className="font-semibold text-neutral-900 truncate">John Doe</div>
            <div className="text-[10px] text-neutral-400 truncate">admin@evergreenhealthandlifestyle.com</div>
          </div>
          <ChevronDown className="h-3 w-3 text-neutral-400 ml-auto" />
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 bg-white flex flex-col min-w-0 overflow-y-auto">
        {/* Header Row */}
        <div className="h-14 border-b border-neutral-100 px-6 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5 text-neutral-400 max-w-xs w-full bg-neutral-50 border border-neutral-100 px-3 py-1.5 rounded-lg">
            <Search className="h-3.5 w-3.5" />
            <input
              type="text"
              placeholder="Search reports or patients..."
              className="bg-transparent border-none outline-none w-full text-xs text-neutral-800 placeholder:text-neutral-400"
              disabled
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="p-1.5 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors relative cursor-pointer">
              <Bell className="h-3.5 w-3.5" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            </button>
            <button className="p-1.5 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-50 rounded-lg transition-colors cursor-pointer">
              <Settings className="h-3.5 w-3.5" />
            </button>
            <div className="w-[1px] h-4 bg-neutral-200"></div>
            <div className="flex items-center gap-2">
              <span className="text-neutral-500 font-medium">Workspace Active</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 flex-1">
          {/* Top Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Line Chart Growth */}
            <div className="bg-neutral-50/50 border border-neutral-100 rounded-xl p-4 flex flex-col justify-between h-36 hover:shadow-md transition-shadow">
              <div>
                <span className="text-neutral-400 font-semibold block text-[10px] uppercase tracking-wider">
                  Conversion Rate
                </span>
                <span className="text-3xl font-extrabold text-neutral-900 mt-1 block">32%</span>
              </div>
              {/* SVG Area Chart */}
              <div className="w-full h-14 mt-2">
                <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Wavy Area */}
                  <path
                    d="M0 30 C15 25, 30 18, 45 22 C60 26, 75 10, 100 5 L100 30 Z"
                    fill="url(#areaGrad)"
                  />
                  {/* Wavy Line */}
                  <path
                    d="M0 30 C15 25, 30 18, 45 22 C60 26, 75 10, 100 5"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                  {/* Dotted Threshold Line */}
                  <line x1="0" y1="20" x2="100" y2="20" stroke="#E5E7EB" strokeWidth="0.5" strokeDasharray="2,2" />
                </svg>
              </div>
            </div>

            {/* Card 2: Donut Chart Summary */}
            <div className="bg-neutral-50/50 border border-neutral-100 rounded-xl p-4 flex items-center justify-between h-36 hover:shadow-md transition-shadow">
              <div className="space-y-2">
                <span className="text-neutral-400 font-semibold block text-[10px] uppercase tracking-wider">
                  Completed Tasks
                </span>
                <span className="text-3xl font-extrabold text-neutral-900 block">12,384</span>
                <div className="flex gap-2 text-[9px] text-neutral-400">
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Active</span>
                  <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span> Hold</span>
                </div>
              </div>
              {/* SVG Donut Chart */}
              <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F3F4F6" strokeWidth="3" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.915"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="3.2"
                    strokeDasharray="72 28"
                    strokeDashoffset="0"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.915"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="3.2"
                    strokeDasharray="18 82"
                    strokeDashoffset="-72"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-[10px] font-bold text-neutral-700">
                  <span>90%</span>
                </div>
              </div>
            </div>

            {/* Card 3: Dual Circular Indicators */}
            <div className="bg-neutral-50/50 border border-neutral-100 rounded-xl p-4 flex flex-col justify-between h-36 hover:shadow-md transition-shadow">
              <span className="text-neutral-400 font-semibold block text-[10px] uppercase tracking-wider">
                System Health
              </span>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="flex items-center gap-2">
                  <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F3F4F6" strokeWidth="2.5" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0ea5e9" strokeWidth="2.5" strokeDasharray="85 15" strokeDashoffset="0" />
                    </svg>
                    <span className="absolute text-[8px] font-bold text-emerald-700">85%</span>
                  </div>
                  <div>
                    <span className="font-bold text-neutral-800 block">CPU</span>
                    <span className="text-[9px] text-neutral-400 block">Optimal</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#F3F4F6" strokeWidth="2.5" />
                      <circle cx="18" cy="18" r="15.915" fill="none" stroke="#60A5FA" strokeWidth="2.5" strokeDasharray="62 38" strokeDashoffset="0" />
                    </svg>
                    <span className="absolute text-[8px] font-bold text-blue-700">62%</span>
                  </div>
                  <div>
                    <span className="font-bold text-neutral-800 block">RAM</span>
                    <span className="text-[9px] text-neutral-400 block">Normal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {/* Card 4: Dial Gauge / Earnings ($12,321) */}
            <div className="bg-neutral-50/50 border border-neutral-100 rounded-xl p-4 md:col-span-2 flex flex-col justify-between h-56 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-neutral-400 font-semibold block text-[10px] uppercase tracking-wider">
                    Total Value Generated
                  </span>
                  <span className="text-3xl font-extrabold text-neutral-900 mt-1 block">$12,321</span>
                </div>
                <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full text-[9px] tracking-wide">
                  +14.2%
                </span>
              </div>

              {/* Gauge */}
              <div className="relative flex justify-center items-end h-24 overflow-hidden mt-2">
                <svg className="w-36 h-36" viewBox="0 0 36 36">
                  {/* Gauge Arc Background */}
                  <path
                    d="M6 18 A12 12 0 0 1 30 18"
                    fill="none"
                    stroke="#F3F4F6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Gauge Arc Fill */}
                  <path
                    d="M6 18 A12 12 0 0 1 30 18"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeDasharray="27 38" 
                    strokeDashoffset="0"
                  />
                </svg>
                <div className="absolute bottom-1 flex flex-col items-center">
                  <span className="text-[9px] text-neutral-400 uppercase tracking-widest font-semibold">Utilization</span>
                  <span className="text-base font-extrabold text-neutral-800">72.4%</span>
                </div>
              </div>
            </div>

            {/* Card 5: Geographic stats / Table (Sales by Country) */}
            <div className="bg-neutral-50/50 border border-neutral-100 rounded-xl p-4 md:col-span-3 flex flex-col justify-between h-56 hover:shadow-md transition-shadow">
              <div>
                <div className="flex items-center justify-between pb-2.5 border-b border-neutral-100 mb-3">
                  <span className="text-neutral-400 font-semibold text-[10px] uppercase tracking-wider flex items-center gap-1.5">
                    <Globe className="h-3.5 w-3.5 text-neutral-400" /> Activity by region
                  </span>
                  <span className="text-[10px] text-neutral-500 font-medium hover:text-emerald-700 transition-colors flex items-center cursor-pointer">
                    View reports <ChevronRight className="h-3 w-3" />
                  </span>
                </div>
                {/* Table list */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-4">
                    <span className="w-16 font-semibold text-neutral-800 text-[11px]">United States</span>
                    <div className="flex-1 bg-neutral-200/50 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-600 h-full rounded-full" style={{ width: "78%" }}></div>
                    </div>
                    <span className="w-10 text-right text-[11px] font-bold text-neutral-700">78%</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-16 font-semibold text-neutral-800 text-[11px]">India</span>
                    <div className="flex-1 bg-neutral-200/50 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: "64%" }}></div>
                    </div>
                    <span className="w-10 text-right text-[11px] font-bold text-neutral-700">64%</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-16 font-semibold text-neutral-800 text-[11px]">Brazil</span>
                    <div className="flex-1 bg-neutral-200/50 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-400 h-full rounded-full" style={{ width: "42%" }}></div>
                    </div>
                    <span className="w-10 text-right text-[11px] font-bold text-neutral-700">42%</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="w-16 font-semibold text-neutral-800 text-[11px]">Germany</span>
                    <div className="flex-1 bg-neutral-200/50 h-2 rounded-full overflow-hidden">
                      <div className="bg-neutral-300 h-full rounded-full" style={{ width: "25%" }}></div>
                    </div>
                    <span className="w-10 text-right text-[11px] font-bold text-neutral-700">25%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}