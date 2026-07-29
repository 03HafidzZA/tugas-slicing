import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CourseCard from '@/components/CourseCard';

export default function Home() {
  // Data dummy untuk 3 kursus (Studi Kasus)
  const courses = [
    {
      id: 1,
      title: "Intro to React",
      category: "Beginner",
      categoryColor: "bg-blue-100 text-blue-700", // Warna biru
      description: "Pelajari dasar-dasar React JS dari nol. Cocok untuk pemula yang ingin menjadi Frontend Developer.",
      price: "Rp. 499.000"
    },
    {
      id: 2,
      title: "Python Fundamentals",
      category: "Popular",
      categoryColor: "bg-green-100 text-green-700", // Warna hijau
      description: "Kuasai bahasa pemrograman Python untuk Data Science dan Backend Development dengan mudah.",
      price: "Rp. 499.000"
    },
    {
      id: 3,
      title: "UI/UX Design Mastery",
      category: "Popular",
      categoryColor: "bg-green-100 text-green-700", // Warna hijau
      description: "Belajar merancang antarmuka yang menarik dan ramah pengguna (user-friendly) menggunakan Figma.",
      price: "Rp. 499.000"
    }
  ];

  return (
    <main className="min-h-screen bg-gray-50 font-sans text-slate-800">
      {/* Memanggil Komponen Navbar & Hero */}
      <Navbar />
      <Hero />
      
      {/* Bagian Catalog Grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-bold mb-8">Katalog Kursus Terbaru</h2>
        
        {/* CSS Grid: 1 kolom di HP, 3 kolom di layar PC (md), jarak antar kolom (gap-6) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Looping / Menampilkan data kursus menggunakan CourseCard */}
          {courses.map((course) => (
            <CourseCard 
              key={course.id}
              title={course.title}
              category={course.category}
              categoryColor={course.categoryColor}
              description={course.description}
              price={course.price}
            />
          ))}

        </div>
      </section>
    </main>
  );
}
