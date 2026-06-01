import React from 'react';

export default function AdminPanel() {
  return (
    <div className="p-6 bg-white dark:bg-slate-800 rounded-3xl shadow-md max-w-2xl mx-auto">
      <h2 className="text-3xl font-black text-indigo-500 mb-4">⚙️ Dashboard Admin Pro</h2>
      <div className="space-y-4">
        <div className="p-4 border rounded-xl">
          <h4 className="font-bold">Manajemen Templat Frame</h4>
          <button className="mt-2 text-xs font-bold px-3 py-1.5 bg-blue-600 text-white rounded-lg">+ Tambah Model Frame Baru</button>
        </div>
        <div className="p-4 border rounded-xl">
          <h4 className="font-bold">Atur Harga & Lisensi Monetisasi Tier</h4>
          <p className="text-xs text-slate-400">Ubah konfigurasi limit pricing Silver Tier & Gold Tier.</p>
        </div>
        <div className="p-4 border rounded-xl">
          <h4 className="font-bold">Log Konten & Audit Filter Komentar</h4>
          <p className="text-xs text-green-500">Sistem pendeteksi badword berjalan lancar tanpa error.</p>
        </div>
      </div>
    </div>
  );
}