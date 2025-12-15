"use client"

export default function Footer() {
  return (
    <footer className="px-8 py-6" style={{ backgroundColor: '#EEF3FD' }}>
      <div className="border-t border-gray-300 mb-4"></div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">© 2025 DSE & ME Platform. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="text-sm text-gray-600 hover:text-gray-800">
            Privacy Policy
          </a>
          <a href="#" className="text-sm text-gray-600 hover:text-gray-800">
            Terms of Service
          </a>
          <a href="#" className="text-sm text-gray-600 hover:text-gray-800">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}