import React, { useState } from 'react';
import CameraView from '../components/CameraView';
import TemplateSelector, { TEMPLATES } from '../components/TemplateSelector';
import FeedbackGallery from '../components/FeedbackGallery';
import { Share2, Download, Award } from 'lucide-react';

export default function Dashboard({ user, setUser }) {
  const [capturedImg, setCapturedImg] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(TEMPLATES[0]);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [stickers, setStickers] = useState([]);

  const handleCapture = (imgData) => {
    setCapturedImg(imgData);
  };

  const handleAddSticker = (emoji) => {
    setStickers([...stickers, { emoji, x: '40%', y: '50%' }]);
  };

  const handleShare = (platform) => {
    const text = encodeURIComponent("Hasil keseruan photobooth online-ku hari ini! Buat punyamu di MemoryBooth 📸✨");
    const shareUrls = {
      whatsapp: `https://api.whatsapp.com/send?text=${text}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}`,
    };
    if (shareUrls[platform]) window.open(shareUrls[platform], '_blank');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-1 space-y-4">
        <TemplateSelector onSelectTemplate={setSelectedTemplate} onSelectFilter={setSelectedFilter} />
        
        {/* Panel Sticker Digital */}
        <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-md">
          <h3 className="font-black text-md text-indigo-500 mb-2">3. Tempel Sticker Seru</h3>
          <div className="flex gap-3 text-3xl">
            {['❤️', '✨', '👑', '😎', '🎉', '🐱'].map((emoji) => (
              <button key={emoji} onClick={() => handleAddSticker(emoji)} className="hover:scale-125 transition-transform">{emoji}</button>
            ))}
          </div>
        </div>

        {/* Pricing Tier Limits Widget */}
        <div className="p-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl text-slate-900 shadow-md">
          <h4 className="font-black flex items-center gap-2"><Award /> Batas Kuota Foto Kamu</h4>
          <p className="text-sm font-semibold mt-1">Kuota Terpakai: 1 / 3 Kali Foto Gratis</p>
          <div className="w-full bg-black/20 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-white h-full w-[33%]" />
          </div>
          <button className="mt-3 w-full bg-white text-orange-600 font-bold text-xs py-2 rounded-xl shadow">Upgrade Premium Sekarang (Mulai Rp15rb)</button>
        </div>
      </div>

      <div className="lg:col-span-2 flex flex-col items-center">
        {!capturedImg ? (
          <CameraView onCapture={handleCapture} selectedTemplate={selectedTemplate} selectedFilter={selectedFilter} activeStickers={stickers} />
        ) : (
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-black text-green-500">✨ Foto Berhasil Dicetak!</h3>
            <img src={capturedImg} alt="Hasil Booth" className="border-4 border-white shadow-xl max-w-sm rounded-xl" />
            
            <div className="flex gap-2 justify-center">
              <a href={capturedImg} download="my-photobooth-memory.png" className="px-4 py-2 bg-slate-900 text-white rounded-xl font-bold flex items-center gap-2"><Download size={16}/> Simpan Foto</a>
              <button onClick={() => handleShare('whatsapp')} className="px-4 py-2 bg-green-500 text-white rounded-xl font-bold">Share WA</button>
              <button onClick={() => handleShare('twitter')} className="px-4 py-2 bg-blue-400 text-white rounded-xl font-bold">Share X</button>
              <button onClick={() => setCapturedImg(null)} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-xl font-bold">Foto Lagi</button>
            </div>
          </div>
        )}
      </div>

      {/* Komponen Feedback Section di paling bawah dashboard */}
      <div className="lg:col-span-3">
         <FeedbackGallery />
      </div>
    </div>
  );
}