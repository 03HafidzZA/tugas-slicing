export default function Hero() {
  return (
    // Background lembut bg-blue-50
    <section className="bg-blue-50 py-20 px-6 text-center flex flex-col items-center justify-center">
      <div className="max-w-3xl">
        
        {/* Teks Judul Besar */}
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Jelajahi Dunia Coding Anda!
        </h1>
        
        {/* Sub Judul */}
        <p className="text-lg text-gray-600 mb-8">
          Pelajari skill baru untuk masa depan. Tersedia berbagai kelas dari tingkat pemula hingga mahir.
        </p>
        
        {/* Tombol CTA dengan efek hover */}
        <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-md hover:bg-blue-700 hover:shadow-lg transition duration-300">
          Jelajahi Kursus
        </button>

      </div>
    </section>
  );
}