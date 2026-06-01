import React from 'react';

// Database Lokal 10 Model Tema Frame Variatif
export const TEMPLATES = [
  { id: 1, name: 'Retro Disco', style: 'border-purple-600 bg-purple-100/20' },
  { id: 2, name: 'Summer Vibes', style: 'border-yellow-400 bg-orange-100/20' },
  { id: 3, name: 'Wedding Rose', style: 'border-pink-300 bg-pink-50/20' },
  { id: 4, name: 'Cyberpunk Neon', style: 'border-cyan-400 bg-cyan-900/20' },
  { id: 5, name: 'Islamic Eid', style: 'border-emerald-600 bg-emerald-50/20' },
  { id: 6, name: 'Midnight Gothic', style: 'border-slate-900 bg-zinc-900/40' },
  { id: 7, name: 'Kawaii Pastel', style: 'border-sky-300 bg-blue-50/20' },
  { id: 8, name: 'Birthday Blow', style: 'border-red-400 bg-red-100/20' },
  { id: 9, name: 'Vintage Paper', style: 'border-amber-700 bg-amber-50/30' },
  { id: 10, name: 'Monochrome Minimal', style: 'border-black bg-white/10' },
];

export const FILTERS = [
  { name: 'Normal', value: 'none' },
  { name: 'Vintage', value: 'sepia(0.8) contrast(1.2)' },
  { name: 'B&W', value: 'grayscale(1)' },
  { name: 'Vibrant Cosmic', value: 'hue-rotate(90deg) saturate(1.5)' },
  { name: 'Soft Dream', value: 'blur(0.5px) brightness(1.1)' }
];

export default function TemplateSelector({ onSelectTemplate, onSelectFilter }) {
  return (
    <div className="w-full bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-md">
      <h3 className="font-black text-md mb-2 text-pink-500">1. Pilih Tema Bingkai (Frame)</h3>
      <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-thin">
        {TEMPLATES.map((t) => (
          <button key={t.id} onClick={() => onSelectTemplate(t)} className="flex-shrink-0 px-4 py-2 border-2 border-pink-400 rounded-xl font-bold bg-pink-50 text-pink-700 text-xs hover:bg-pink-500 hover:text-white transition-colors">
            {t.name}
          </button>
        ))}
      </div>

      <h3 className="font-black text-md mt-4 mb-2 text-purple-500">2. Pilih Filter Kamera</h3>
      <div className="flex gap-2 overflow-x-auto">
        {FILTERS.map((f, i) => (
          <button key={i} onClick={() => onSelectFilter(f.value)} className="px-4 py-2 bg-slate-100 dark:bg-slate-700 rounded-xl text-xs font-semibold">
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}