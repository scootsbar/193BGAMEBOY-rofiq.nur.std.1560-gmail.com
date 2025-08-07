'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Inter } from 'next/font/google';
import { useAppContext } from './AppContext';
import LoadingScreen from './LoadingScreen';

const inter = Inter({ subsets: ['latin'] });

export default function Home() {
  const { showLoadingScreen, completeLoading } = useAppContext();
  
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/img/wallpaper.svg"
          alt="Background"
          fill
          sizes="100vw"
          style={{ objectFit: 'cover' }}
          quality={100}
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>
      
      {/* Loading Screen - hanya ditampilkan jika showLoadingScreen = true */}
      {showLoadingScreen && <LoadingScreen onLoadingComplete={completeLoading} />}
      
      {/* Game Boy Container */}
      <div className="relative z-10 w-full max-w-[320px] sm:max-w-md mx-auto">
        {/* Game Boy Body */}
        <div className="bg-gray-300 rounded-[30px] p-3 sm:p-5 pt-6 sm:pt-8 pb-12 sm:pb-16 shadow-xl border-4 border-gray-400">
          {/* Top Curve */}
          <div className="absolute top-0 left-10 right-10 h-3 bg-gray-300 rounded-t-lg"></div>
          
          {/* Power Light - Moved higher up */}
          <div className="absolute top-3 left-6 flex items-center">
            <div className="w-2 sm:w-3 h-2 sm:h-3 rounded-full bg-red-500 mr-1 sm:mr-2"></div>
            <span className="text-[8px] sm:text-[10px] text-gray-700 font-bold">POWER</span>
          </div>
          
          {/* Brand - Moved outside the screen */}
          <div className="absolute top-3 right-6">
            <span className="text-[8px] sm:text-[10px] text-gray-700 font-bold italic">HEYTML-BOY</span>
          </div>
          
          {/* Screen Border */}
          <div className="bg-gray-800 rounded-lg p-2 sm:p-3 mb-4 sm:mb-8 mt-2 sm:mt-3">
            {/* Screen */}
            <div className="retro-screen bg-black rounded-lg p-2 sm:p-4 mb-1">
              <h1 className="text-xl sm:text-2xl font-bold text-center text-green-400 mb-0.5 sm:mb-2 retro-text">Happy Birthday!</h1>
              <p className="text-sm sm:text-base text-yellow-300 text-center retro-text whitespace-nowrap">Press Start Button</p>
            </div>
            
            {/* Screen Decoration */}
            <div className="flex justify-between items-center px-1">
              <span className="text-[6px] sm:text-[8px] text-gray-500 font-bold">DOT MATRIX WITH STEREO SOUND</span>
              <div className="flex items-center">
                <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-red-500 mr-0.5 sm:mr-1"></div>
                <span className="text-[6px] sm:text-[8px] text-gray-500">BATTERY</span>
              </div>
            </div>
          </div>
          
          {/* Buttons Container */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-10">
            {/* Menu Buttons */}
            <div className="col-span-2 grid grid-cols-2 gap-2 sm:gap-4 mb-2">
              <Link href="/message" className="retro-button bg-blue-500 text-white font-bold py-2 sm:py-3 px-2 sm:px-4 rounded-lg text-center hover:bg-blue-600 transition-colors text-xs sm:text-base">
                Message
              </Link>
              <Link href="/gallery" className="retro-button bg-red-500 text-white font-bold py-2 sm:py-3 px-2 sm:px-4 rounded-lg text-center hover:bg-red-600 transition-colors text-xs sm:text-base">
                Gallery
              </Link>
              <Link href="/music" className="retro-button bg-purple-500 text-white font-bold py-2 sm:py-3 px-2 sm:px-4 rounded-lg text-center hover:bg-purple-600 transition-colors text-xs sm:text-base">
                Music
              </Link>
              <Link href="/tetris" className="retro-button bg-green-500 text-white font-bold py-2 sm:py-3 px-2 sm:px-4 rounded-lg text-center hover:bg-green-600 transition-colors text-xs sm:text-base">
                Tetris
              </Link>
            </div>
            
            {/* D-Pad - Fixed proportions and spacing */}
            <div className="relative h-20 sm:h-24 flex items-center justify-center">
              <div className="relative w-20 sm:w-24 h-20 sm:h-24">
                {/* Central circle first as base */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 sm:w-8 h-6 sm:h-8 bg-gray-700 rounded-full"></div>
                
                {/* Direction buttons with fixed positions */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 h-8 sm:h-10 bg-gray-900 flex items-center justify-center rounded-sm">
                  <span className="text-gray-400 text-[10px] sm:text-xs">↑</span>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 sm:w-10 h-8 sm:h-10 bg-gray-900 flex items-center justify-center rounded-sm">
                  <span className="text-gray-400 text-[10px] sm:text-xs">↓</span>
                </div>
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 sm:w-10 h-8 sm:h-10 bg-gray-900 flex items-center justify-center rounded-sm">
                  <span className="text-gray-400 text-[10px] sm:text-xs">←</span>
                </div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-8 sm:w-10 h-8 sm:h-10 bg-gray-900 flex items-center justify-center rounded-sm">
                  <span className="text-gray-400 text-[10px] sm:text-xs">→</span>
                </div>
              </div>
            </div>
            
            {/* A/B Buttons */}
            <div className="flex items-center justify-end space-x-3 sm:space-x-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-600 rounded-full flex items-center justify-center shadow-md">
                <span className="text-[10px] sm:text-xs font-bold text-white">B</span>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-red-600 rounded-full flex items-center justify-center shadow-md">
                <span className="text-[10px] sm:text-xs font-bold text-white">A</span>
              </div>
            </div>
          </div>
          
          {/* Start/Select Buttons - Made horizontal */}
          <div className="flex justify-center items-center space-x-4 sm:space-x-6">
            <div>
              <div className="w-10 sm:w-12 h-3 sm:h-4 bg-gray-700 rounded-full flex items-center justify-center">
                <span className="text-[6px] sm:text-[8px] text-gray-400">SELECT</span>
              </div>
            </div>
            <Link href="/message">
              <div className="w-10 sm:w-12 h-3 sm:h-4 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-600 transition-colors">
                <span className="text-[6px] sm:text-[8px] text-gray-400">START</span>
              </div>
            </Link>
          </div>
          
          {/* Bottom Curve */}
          <div className="absolute bottom-0 left-10 right-10 h-3 bg-gray-300 rounded-b-lg"></div>
          
          {/* Speaker Holes */}
          <div className="absolute bottom-6 sm:bottom-8 right-5 sm:right-6">
            <div className="grid grid-cols-3 gap-0.5 sm:gap-1">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-500 rounded-full"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom animation for pulse */}
      <style jsx global>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        .animate-pulse {
          animation: pulse 1s ease-in-out infinite;
        }
      `}</style>
    </main>
  );
} 