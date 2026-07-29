// Mendefinisikan properti apa saja yang diterima oleh kartu ini
interface CourseCardProps {
  title: string;
  category: string;
  categoryColor: string;
  description: string;
  price: string;
}

export default function CourseCard({ title, category, categoryColor, description, price }: CourseCardProps) {
  return (
    // Kotak putih, sudut membulat, bayangan, dan efek hover (shadow-xl & translate-y-1)
    <div className="bg-white rounded-xl shadow-md p-5 flex flex-col hover:shadow-xl hover:-translate-y-1 transition duration-300 border border-gray-100">
      
      {/* Area Gambar (Placeholder/Kosongan) */}
      <div className="w-full h-40 bg-slate-100 rounded-lg mb-4 flex items-center justify-center border-2 border-dashed border-slate-300">
        <span className="text-slate-400 text-sm">Ilustrasi Gambar</span>
      </div>
      
      {/* Badge Kategori */}
      <div className="mb-3">
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${categoryColor}`}>
          {category}
        </span>
      </div>
      
      {/* Judul Kursus */}
      <h3 className="font-bold text-xl text-gray-800 mb-2">{title}</h3>
      
      {/* Deskripsi (line-clamp-2 agar maksimal 2 baris) */}
      <p className="text-sm text-gray-600 line-clamp-2 mb-4 grow">
        {description}
      </p>
      
      {/* Harga */}
      <div className="font-bold text-lg text-blue-600 mb-4">{price}</div>
      
      {/* Tombol Beli */}
      <button className="w-full bg-gray-800 text-white py-2.5 rounded-lg font-medium hover:bg-gray-900 transition">
        Beli / Ikuti
      </button>

    </div>
  );
}