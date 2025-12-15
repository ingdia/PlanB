import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Participants() {
  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#EEF3FD' }}>
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-4 overflow-auto" style={{ backgroundColor: '#EEF3FD' }}>
          <h1 className="text-2xl font-bold mb-4">Participants</h1>
          <p>Participants content will be here</p>
        </main>
        <Footer />
      </div>
    </div>
  );
}