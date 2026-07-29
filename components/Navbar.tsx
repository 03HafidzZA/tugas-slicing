export default function Navbar() {
  return (
    // Gunakan sticky top-0 agar menempel di atas
    <nav className="sticky top-0 z-50 bg-white border-b px-6 py-4 shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        {/* Logo/Judul Web */}
        <div className="font-bold text-2xl text-blue-600 tracking-wide">
          CODE CAMP
        </div>

        {/* Link Navigasi & Tombol Login */}
        <div className="flex items-center gap-6">
          <a href="#" className="text-gray-600 hover:text-blue-600 transition">Home</a>
          <a href="#" className="text-gray-600 hover:text-blue-600 transition">Courses</a>
          
          <button className="bg-gray-800 text-white px-5 py-2 rounded-lg font-medium hover:bg-gray-900 transition">
            Login
          </button>
        </div>

      </div>
    </nav>
  );
}