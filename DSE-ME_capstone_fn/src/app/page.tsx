import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
// import PasswordInput from "@/components/ui/password";
// import Image from "next/image";
import React from 'react'

function page() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#EEF3FD' }}>
       <Sidebar />
       <div className="flex-1 flex flex-col">
         <Navbar />
         <main className="flex-1 p-4 overflow-auto" style={{ backgroundColor: '#EEF3FD' }}>
           {/* <p>Main content area</p> */}
         </main>
         <Footer />
       </div>
    </div>
  )
}

export default page
  

