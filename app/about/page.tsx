import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f9f9f9] text-[#1a1c1c] font-sans">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <h1 className="text-4xl font-black tracking-tight lg:text-6xl">Tentang Murai Elite</h1>
        <p className="mt-8 text-lg leading-relaxed text-surface-variant max-w-3xl">
          Murai Elite adalah platform eksklusif yang menghubungkan para kolektor burung Murai Batu dengan para peternak profesional terbaik di seluruh Indonesia. Kami memastikan setiap transaksi didukung oleh dokumentasi yang sah dan jaminan kualitas.
        </p>
      </main>
      <Footer />
    </div>
  );
}
