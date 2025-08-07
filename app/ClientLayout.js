'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ClientLayout({ children }) {
  const audioRef = useRef(null);
  const pathname = usePathname();
  
  useEffect(() => {
    // Tambahkan timestamp sebagai query parameter untuk mencegah caching
    const timestamp = new Date().getTime();
    // Buat audio player jika belum ada
    if (!audioRef.current) {
      audioRef.current = new Audio(`/music/lagu latar.mp3?v=${timestamp}`);
      audioRef.current.loop = true;
    }
    
    // Event handler untuk memulai audio setelah loading screen selesai
    const handleLoadingComplete = () => {
      if (audioRef.current && pathname !== '/music') {
        audioRef.current.play().catch(err => {
          console.log('Playback after loading prevented:', err);
        });
      }
    };
    
    // Fungsi untuk memainkan audio dengan handling user interaction
    const handleUserInteraction = () => {
      if (audioRef.current && pathname !== '/music') {
        audioRef.current.play().catch(err => {
          console.log('Playback error:', err);
        });
      }
      // Hapus event listener setelah audio berhasil dimainkan
      document.removeEventListener('click', handleUserInteraction);
    };
    
    // Tambahkan event listener untuk menangani interaksi pertama user
    document.addEventListener('click', handleUserInteraction);
    
    // Tambahkan event listener untuk menangani selesainya loading
    window.addEventListener('loadingComplete', handleLoadingComplete);
    
    // Kelola audio berdasarkan pathname
    if (pathname === '/music') {
      // Pause audio di halaman music
      if (audioRef.current) {
        audioRef.current.pause();
      }
    } else {
      // Play audio di halaman lain
      if (audioRef.current) {
        // Periksa apakah audio sedang diputar
        if (audioRef.current.paused) {
          audioRef.current.play().catch(err => {
            console.log('Playback error during route change:', err);
          });
        }
      }
    }
    
    return () => {
      document.removeEventListener('click', handleUserInteraction);
      window.removeEventListener('loadingComplete', handleLoadingComplete);
    };
  }, [pathname]);
  
  return <>{children}</>;
} 