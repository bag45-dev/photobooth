import React, { useState } from 'react';
import { ArrowRight, Sparkles, Shield, Smartphone } from 'lucide-react';

export default function Home({ setPage }) {
  const [showTutorial, setShowTutorial] = useState(false);

  return (
    <div className="text-center py-12 max-w-4xl mx-auto">
      <h1 className="text-5xl md:text-7xl font-black bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 bg-clip-text text-transparent tracking-tight animate-pulse">
        Abadikan Memori <br />Nyata Secara Digital
      </h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto">
        Rasakan sensasi berfoto di mesin photobooth fisik langsung dari browsermu lengkap dengan frame unik, sticker, dan cetak kilat!
      </p>

      <div className="mt-8 flex justify-center gap-4">
        <button onClick={() => setPage('dashboard')} className="px-8 py-4 bg-pink-500 text-white font-black text-lg rounded-2xl shadow-xl hover:bg-pink-600 flex items-center gap-2 transform hover:-translate-y-1 transition-all">
          Mulai Sekarang <ArrowRight />
        </button>
        <button onClick={() => setShowTutorial(true)} className="px-6 py-4 bg-white dark:bg-slate-800 font-bold rounded-2xl shadow-md border">
          Cara Kerja 🎬
        </button>
      </div>

      {/* Tutorial Interactive Modal Overlay */}
      {showTutorial && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4 transition-all">
          <div className="bg-white dark:bg-slate-800 p-8 rounded-3xl max-w-md w-full text-left relative shadow-2xl">
            <h3 className="text-2xl font-black mb-4 text-pink-500">📸 3 Langkah Mudah Photobooth</h3>
            <div className="space-y-4">
              <div className="flex gap-3"><Sparkles className="text-yellow-400 flex-shrink-0" /><p><b>Pilih Tema:</b> Cari 1 dari 10+ frame estetis favoritmu.</p></div>
              <div className="flex gap-3"><Smartphone className="text-blue-400 flex-shrink-0" /><p><b>Gaya & Pose:</b> Kamera akan menghitung mundur otomatis 3 detik sebelum menjepret.</p></div>
              <div className="flex gap-3"><Shield className="text-green-400 flex-shrink-0" /><p><b>Simpan & Share:</b> Download langsung tanpa watermark bagi member premium!</p></div>
            </div>
            <button onClick={() => setShowTutorial(false)} className="mt-6 w-full p-3 bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-black rounded-xl">
              Paham, Gas Pol!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}