'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Gallery() {
  const [printIndex, setPrintIndex] = useState(-1); // Indeks foto yang sedang dicetak
  const [printProgress, setPrintProgress] = useState(0); // Progress pencetakan (0-100)
  const [isPrinting, setIsPrinting] = useState(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState(false);
  const photostripRef = useRef(null);
  const printAnimationRef = useRef(null);

  // Media yang akan ditampilkan (4 foto + 1 video)
  const mediaItems = [
    { type: 'image', src: '/img/gallery/foto1.jpg', alt: '#1' },
    { type: 'image', src: '/img/gallery/foto2.jpg', alt: '#2' },
    { type: 'image', src: '/img/gallery/foto3.jpg', alt: '#3' },
    { type: 'image', src: '/img/gallery/foto4.jpg', alt: '#4' },
    { type: 'video', src: '/img/gallery/video.mp4', alt: 'Clip Dump' }
  ];

  // Mulai proses pencetakan
  const startPrinting = () => {
    setPrintIndex(-1);
    setPrintProgress(0);
    setIsPrinting(true);
    
    // Mulai mencetak foto pertama setelah delay
    setTimeout(() => {
      printPhoto(0);
    }, 1000);
  };
  
  // Mencetak foto dengan indeks tertentu
  const printPhoto = (index) => {
    // Pastikan indeks tidak melebihi jumlah foto yang tersedia
    if (index >= mediaItems.length) {
      setIsPrinting(false);
      return;
    }
    
    // Set foto yang sedang dicetak saat ini
    setPrintIndex(index);
    setPrintProgress(0);
    
    // Animasi pencetakan progresif
    let startTime = null;
    const duration = 2500; // Durasi pencetakan 2.5 detik
    
    const animatePrinting = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      
      if (elapsed < duration) {
        // Update progres pencetakan (0-100)
        const progress = Math.min(100, (elapsed / duration) * 100);
        setPrintProgress(progress);
        
        // Scroll ke bawah seiring dengan pencetakan
        if (photostripRef.current) {
          photostripRef.current.scrollTop = photostripRef.current.scrollHeight;
        }
        
        // Lanjutkan animasi
        printAnimationRef.current = requestAnimationFrame(animatePrinting);
      } else {
        // Pencetakan selesai
        setPrintProgress(100);
        
        // Jika ini foto terakhir (video)
        if (index === mediaItems.length - 1) {
          setTimeout(() => {
            setIsPrinting(false);
            // Langsung tampilkan video player setelah selesai mencetak card video
            setShowVideoPlayer(true);
          }, 1000);
          return;
        }
        
        // Beri jeda sebentar sebelum mencetak foto berikutnya
        setTimeout(() => {
          printPhoto(index + 1);
        }, 1000);
      }
    };
    
    // Mulai animasi pencetakan
    printAnimationRef.current = requestAnimationFrame(animatePrinting);
  };

  // Bersihkan animasi jika komponen unmount
  useEffect(() => {
    return () => {
      if (printAnimationRef.current) {
        cancelAnimationFrame(printAnimationRef.current);
      }
    };
  }, []);

  // Fungsi untuk mereset dan memulai ulang
  const resetPhotostrip = () => {
    setShowVideoPlayer(false);
    setPrintIndex(-1);
    setPrintProgress(0);
    setIsPrinting(false);
    
    if (printAnimationRef.current) {
      cancelAnimationFrame(printAnimationRef.current);
    }
    
    // Mulai pencetakan baru setelah reset
    setTimeout(startPrinting, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 p-4 relative">
      {/* Photobox Machine */}
      <div className="max-w-md mx-auto bg-gray-800 border-4 border-yellow-300 rounded-xl overflow-hidden shadow-2xl p-6 relative">
        {/* Machine Header */}
        <div className="retro-screen bg-black rounded-lg p-4 mb-6">
          <h1 className="text-2xl font-bold text-center text-green-400 mb-2 retro-text">Gallery</h1>
          
          {/* Photo Booth Machine Top */}
          <div className="relative w-full h-12 bg-gray-700 rounded-t-lg flex items-center justify-between px-4 mb-2">
            <div className={`w-3 h-3 rounded-full ${isPrinting ? 'bg-red-500 animate-pulse' : 'bg-red-800'}`}></div>
            <div className="font-bold text-yellow-300 text-xs tracking-widest">HEYTML PHOTOBOX</div>
            <div className={`w-3 h-3 rounded-full ${!isPrinting && printIndex >= 0 ? 'bg-green-500' : 'bg-green-800'}`}></div>
          </div>
          
          {/* Photo Print Slot - slot keluarnya foto */}
          <div className="relative w-full h-10 bg-gray-600 mb-2 overflow-hidden flex justify-center items-center">
            <div className="w-4/5 h-2 bg-black"></div>
            {isPrinting && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-4/5 h-3 bg-white animate-pulse"></div>
            )}
          </div>
          
          {/* Photo Display Area - area tampilan foto */}
          <div className="bg-gray-800 rounded-lg p-2 border-2 border-gray-700 min-h-[400px] flex flex-col items-center justify-start relative">
            {/* Status awal - tampilan ketika belum ada foto */}
            {printIndex === -1 && !isPrinting && (
              <div className="absolute inset-0 bg-gray-900 rounded flex flex-col items-center justify-center">
                <p className="text-gray-500 text-sm mb-6">Photobox siap digunakan</p>
                <button
                  onClick={startPrinting}
                  className="bg-red-500 hover:bg-red-600 text-white text-xs py-2 px-4 rounded-lg retro-text transition-colors animate-pulse"
                >
                  MULAI CETAK
                </button>
              </div>
            )}
            
            {/* Status saat mencetak - tampilan ketika sedang mempersiapkan */}
            {printIndex === -1 && isPrinting && (
              <div className="absolute inset-0 bg-gray-900 rounded flex items-center justify-center">
                <p className="text-gray-500 text-sm animate-pulse">Mempersiapkan photobox...</p>
              </div>
            )}
            
            {/* Photostrip Container - wadah untuk strip foto */}
            <div 
              ref={photostripRef}
              className="w-full h-full overflow-y-auto hide-scrollbar"
              style={{ display: printIndex >= 0 ? 'block' : 'none' }}
            >
              {/* Strip Foto - kumpulan foto yang dicetak */}
              <div className="flex flex-col items-center py-4 space-y-4">
                {/* Foto yang sudah dicetak */}
                {Array.from({ length: printIndex }).map((_, index) => (
                  <div key={index} className="w-4/5">
                    <PrintedPhoto photo={mediaItems[index]} index={index} />
                  </div>
                ))}
                
                {/* Foto yang sedang dicetak saat ini */}
                {printIndex >= 0 && printIndex < mediaItems.length && (
                  <div className="w-4/5 relative overflow-hidden">
                    {/* Foto lengkap (akan terlihat bagian demi bagian) */}
                    <div className="relative" style={{ clipPath: `inset(0 0 ${100 - printProgress}% 0)` }}>
                      <PrintedPhoto 
                        photo={mediaItems[printIndex]} 
                        index={printIndex} 
                        isActive={true}
                        onClick={() => mediaItems[printIndex].type === 'video' && printProgress === 100 && setShowVideoPlayer(true)}
                      />
                    </div>
                    
                    {/* Indikator printing */}
                    {printProgress < 100 && (
                      <div 
                        className="absolute w-full h-3 bg-red-500 opacity-50" 
                        style={{ 
                          top: `${printProgress}%`, 
                          transform: 'translateY(-50%)',
                          boxShadow: '0 0 10px rgba(255,0,0,0.7)' 
                        }}
                      />
                    )}
                  </div>
                )}
                
                {/* Status pencetakan - dipindah ke bawah foto */}
                {isPrinting && printIndex >= 0 && (
                  <div className="w-4/5 text-center mt-2">
                    <p className="text-yellow-300 text-xs animate-pulse">
                      Mencetak foto {printIndex + 1} dari {mediaItems.length - 1}... ({Math.round(printProgress)}%)
                    </p>
                  </div>
                )}
                
                {/* Tombol CETAK ULANG di bawah card video */}
                {printIndex === mediaItems.length - 1 && printProgress === 100 && !isPrinting && !showVideoPlayer && (
                  <div className="w-4/5">
                    <button
                      onClick={resetPhotostrip}
                      className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 w-full rounded-lg retro-text transition-colors"
                    >
                      CETAK ULANG
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            {/* Video Player Modal */}
            {showVideoPlayer && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 transition-opacity duration-300">
                <div className="relative transform transition-transform duration-300 scale-100">
                  <button 
                    onClick={() => setShowVideoPlayer(false)}
                    className="absolute -top-10 right-0 text-white text-xl bg-red-600 w-8 h-8 rounded-full flex items-center justify-center"
                  >
                    ×
                  </button>
                  <div className="bg-black rounded-lg shadow-2xl border-4 border-yellow-300 overflow-hidden flex flex-col">
                    <div className="p-2 bg-gray-800 text-yellow-300 text-center text-sm retro-text">
                      Clip Dump
                    </div>
                    <div className="w-[280px] md:w-[320px] flex items-center justify-center bg-black">
                      <video
                        controls
                        autoPlay
                        className="w-full"
                        playsInline
                      >
                        <source src={mediaItems[4].src} type="video/mp4" />
                        Browser Anda tidak mendukung pemutaran video.
                      </video>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {/* Machine Control Buttons - panel kontrol mesin */}
          <div className="relative w-full h-12 bg-gray-700 rounded-b-lg flex items-center justify-center gap-4 mt-2">
            <div className="w-12 h-5 rounded-full bg-gray-800"></div>
            <div className="w-12 h-5 rounded-full bg-gray-800"></div>
          </div>
        </div>
        
        <Link href="/music" className="block w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg text-center hover:bg-green-600 transition-colors retro-button mb-4">
          SELANJUTNYA
        </Link>
        
        <Link href="/" className="block w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg text-center hover:bg-red-600 transition-colors retro-button">
          KEMBALI
        </Link>
      </div>
      
      {/* Custom style */}
      <style jsx global>{`
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        
        .border-l-12 {
          border-left-width: 12px;
        }
        
        @keyframes print-glow {
          0%, 100% { 
            opacity: 0.5;
            box-shadow: 0 0 5px rgba(255,0,0,0.5);
          }
          50% { 
            opacity: 0.8;
            box-shadow: 0 0 15px rgba(255,0,0,0.8);
          }
        }
        
        .print-indicator {
          animation: print-glow 0.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
// Komponen Foto yang sudah dicetak
function PrintedPhoto({ photo, index, isActive = false, onClick }) {
  if (!photo) return null;
  
  return (
    <div className={`bg-white p-3 rounded-md shadow-lg relative ${isActive ? 'ring-2 ring-green-400' : ''}`}>
      {/* Isi foto */}
      <div 
        className="relative bg-black w-full h-52 mb-2 overflow-hidden"
        onClick={onClick}
        style={{ cursor: photo.type === 'video' && isActive ? 'pointer' : 'default' }}
      >
        {/* Konten foto/video */}
        {photo.type === 'image' ? (
          <div className="relative w-full h-full">
            <Image 
              src={photo.src}
              alt={photo.alt}
              fill
              style={{ objectFit: 'contain' }}
              priority
            />
          </div>
        ) : (
          /* Thumbnail video */
          <div 
            className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900"
          >
            <div className="w-16 h-16 rounded-full bg-red-600 bg-opacity-75 flex items-center justify-center mb-2">
              <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-white border-b-8 border-b-transparent ml-1"></div>
            </div>
            <p className="text-white text-xs animate-pulse mb-1">Klik untuk memutar video</p>
          </div>
        )}
        
        {/* Caption foto */}
        <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-60 py-1 px-2">
          <p className="text-yellow-300 text-xs text-center retro-text">{photo.alt}</p>
        </div>
      </div>
      
      {/* Detail foto - tanggal */}
      <div className="flex justify-between items-center">
        <div className="w-2 h-2 rounded-full bg-black"></div>
        <div className="px-3 py-0.5 bg-yellow-400 text-xs text-black font-bold rounded">
          {new Date().toLocaleDateString('id-ID', {
            year: '2-digit',
            month: '2-digit',
            day: '2-digit'
          })}
        </div>
        <div className="w-2 h-2 rounded-full bg-black"></div>
      </div>
    </div>
  );
}
