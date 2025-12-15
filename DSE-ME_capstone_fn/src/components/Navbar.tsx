"use client"

import { Bell } from "lucide-react"

export default function Navbar() {
  return (
    <header className="px-8 py-8 flex items-center justify-between" style={{ backgroundColor: '#EEF3FD' }}>
      <div>
        <h1 className="text-2xl font-bold" style={{ color: '#34597E' }}>Facilitator Dashboard</h1>
        {/* <p className="text-xl py-2" style={{ color: '#796666' }}>Overview</p> */}
      </div>

      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <div className="relative cursor-pointer">
          <Bell size={24} style={{ color: '#34597E' }} />
          {/* <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            3
          </span> */}
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-sky-700 rounded-full flex items-center justify-center text-white font-semibold">
            DI
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-gray-800">diane</p>
            <p className="text-xs" style={{ color: '#0B609D' }}>diane@gmail.com</p>
          </div>
          {/* <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-semibold">
            DI
          </div> */}
        </div>
      </div>
    </header>
  )
}