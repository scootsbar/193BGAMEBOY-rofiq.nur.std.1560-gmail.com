'use client';

import { useState, useEffect, useRef } from 'react';

export default function LoadingScreen({ onLoadingComplete }) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('BOOTING...');
  const intervalRef = useRef(null);

  // Fungsi untuk update teks loading berdasarkan progress
  const updateLoadingText = (progress) => {
    if (progress < 20) {
      setLoadingText('BOOTING SYSTEM...');
    } else if (progress < 40) {
      setLoadingText('INITIALIZING...');
    } else if (progress < 60) {
      setLoadingText('LOADING GAME DATA...');
    } else if (progress < 80) {
      setLoadingText('PREPARING BIRTHDAY SURPRISE...');
    } else {
      setLoadingText('READY!');
    }
  };
  
  useEffect(() => {
    let progress = 0;
    
    // Setup interval untuk loading progress
    intervalRef.current = setInterval(() => {
      progress += 2;
      
      // Update state dengan nilai progress saat ini
      setLoadingProgress(progress);
      updateLoadingText(progress);
      
      if (progress >= 100) {
        clearInterval(intervalRef.current);
        
        // Tunggu sedikit setelah 100% sebelum menghilangkan loading screen
        setTimeout(() => {
          // Panggil callback untuk memberi tahu parent bahwa loading selesai
          if (onLoadingComplete) {
            onLoadingComplete();
          }
          
          // Memicu custom event untuk audio player
          if (typeof window !== 'undefined') {
            const loadingCompleteEvent = new Event('loadingComplete');
            window.dispatchEvent(loadingCompleteEvent);
          }
        }, 800);
      }
    }, 150);
    
    // Cleanup interval saat komponen unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []); // useEffect hanya dijalankan saat komponen di-mount

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="w-full max-w-md p-6">
        <div className="border-4 border-green-500 rounded-lg p-6 bg-black">
          <h2 className="text-green-400 text-xl mb-4 font-bold retro-text text-center">HEYTML-BOY</h2>
          
          {/* Terminal-style loading text */}
          <div className="mb-4 font-mono text-green-400 flex items-center">
            <span className="mr-2">{'>'}</span>
            <span>{loadingText}</span>
            <span className="animate-pulse ml-1">_</span>
          </div>
          
          {/* Progress bar */}
          <div className="w-full bg-gray-900 h-6 rounded-lg overflow-hidden border border-green-800 mb-2">
            <div 
              className="h-full bg-green-500 transition-all duration-300 flex items-center justify-end px-2"
              style={{ width: `${loadingProgress}%` }}
            >
              <span className="text-black text-xs font-bold">{Math.round(loadingProgress)}%</span>
            </div>
          </div>
          
          {/* Fun retro-style reminder */}
          <p className="text-yellow-400 text-xs text-center mt-4 retro-text animate-pulse">
            SMILE!
          </p>
        </div>
      </div>
    </div>
  );
} 