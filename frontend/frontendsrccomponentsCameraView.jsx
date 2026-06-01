import React, { useRef, useState, useEffect } from 'react';
import { Camera, RefreshCw, Sparkles, Volume2, VolumeX } from 'lucide-react';

export default function CameraView({ onCapture, selectedTemplate, selectedFilter, activeStickers }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [bgMusic, setBgMusic] = useState(false);
  const audioRef = useRef(new Audio('/audio/bg-music.mp3'));
  const shutterAudio = new Audio('/audio/shutter.mp3');

  useEffect(() => {
    startCamera();
    audioRef.current.loop = true;
    return () => audioRef.current.pause();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setHasPermission(true);
      }
    } catch (err) {
      console.error("Akses kamera ditolak", err);
    }
  };

  const handleTriggerCapture = () => {
    setCountdown(3);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          capturePhoto();
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const capturePhoto = () => {
    shutterAudio.play();
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Terapkan filter CSS ke canvas saat render gambar
    ctx.filter = selectedFilter;
    ctx.drawImage(video, 0, 0, 640, 480);
    
    // Ambil Data URL hasil render gambar gabungan
    const dataUrl = canvas.toDataURL('image/png');
    onCapture(dataUrl);
  };

  const toggleMusic = () => {
    if (bgMusic) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setBgMusic(!bgMusic);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Kontrol Suara Musik Latar */}
      <button onClick={toggleMusic} className="flex items-center gap-2 px-3 py-1 bg-white dark:bg-slate-800 rounded-full shadow text-sm font-semibold">
        {bgMusic ? <Volume2 size={16} className="text-green-500" /> : <VolumeX size={16} className="text-red-500" />}
        Musik Latar
      </button>

      <div className="relative border-8 border-white dark:border-slate-800 shadow-2xl rounded-3xl overflow-hidden bg-black w-[340px] h-[480px] md:w-[400px] md:h-[560px]">
        {/* Render Frame Templat Di Atas Kamera */}
        <div className={`absolute inset-0 pointer-events-none z-10 border-[16px] ${selectedTemplate.style}`} />

        {/* Real-time Filter Kamera */}
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="w-full h-full object-cover scale-x-[-1]" 
          style={{ filter: selectedFilter }}
        />

        {/* Render Digital Stickers Layer */}
        {activeStickers.map((stk, idx) => (
          <span key={idx} className="absolute text-4xl cursor-move pointer-events-none" style={{ top: stk.y, left: stk.x }}>
            {stk.emoji}
          </span>
        ))}

        {/* Efek Countdown Flash Screen */}
        {countdown !== null && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-30">
            <h1 className="text-8xl font-black text-yellow-400 animate-ping">{countdown}</h1>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} width="640" height="480" className="hidden" />

      <button 
        onClick={handleTriggerCapture} 
        className="px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-full font-black text-xl shadow-lg flex items-center gap-3 hover:scale-105 active:scale-95 transition-all"
      >
        <Camera /> AMBIL FOTO!
      </button>
    </div>
  );
}