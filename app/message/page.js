'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Message() {
  const [displayText, setDisplayText] = useState('');
  const [showFullMessage, setShowFullMessage] = useState(false);
  
  const fullMessage = `    
Hai Sayang, 

Happy Birthday!

Tepat 23 tahun lalu kamu hadir ke dunia ini sebagai bayi kecil yang ganteng dan sehat. Terimakasih ya Umi sudah melahirkan anak baik ini. Semoga segala keinginanmu tercapai, mimpi-mimpi dan doa-doa mu terwujud. Aku selalu bersyukur bisa ngeliat kamu jadi versi terbaik dari dirimu hari demi hari, semoga aku akan tetap bisa melihat dan menemani kamu berproses sampai di titik terbaik mu ya :).

Kalo diinget inget aku ga nyangka bisa sama kamu di hari ulang tahun mu tahun ini, tahun lalu aku kan sebagai tim hore aja😋 Makasih ya sayang udah mau jadi temen curhat ku, temenin hari hari ku, ngertiin semua moody ku, sabar dengan semua overthinking ku, ya walaupun kamu banyak nyebelin nya juga sih😏. Semoga tahun ini kamu makin kece, makin sabar ngadepin aku, makin banyak momen bahagia, dan makin dicintai, karena kamu emang pantas dapetin semua itu. Jangan lupa, kita tetap harus selalu jalan bareng, ngejar mimpi, dan ngelewatin segala drama hidup dengan tawa💓 

I love you, always <3 
aku tunggu 100% mu untuk aku ya!💓`;

  useEffect(() => {
    if (!showFullMessage) {
      let index = 0;
      const interval = setInterval(() => {
        if (index < fullMessage.length) {
          if (index === 0) {
            setDisplayText(fullMessage.substring(0, 2));
            index = 2;
          } else {
            setDisplayText((prev) => prev + fullMessage.charAt(index));
            index++;
          }
        } else {
          clearInterval(interval);
          setShowFullMessage(true);
        }
      }, 50);
      return () => clearInterval(interval);
    } else {
      setDisplayText(fullMessage);
    }
  }, [showFullMessage]);

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 p-2 sm:p-4 flex items-center justify-center">
      <div className="w-full max-w-[360px] sm:max-w-md mx-auto bg-gray-900 border-4 border-yellow-300 rounded-xl overflow-hidden shadow-2xl p-3 sm:p-6">
        <div className="retro-screen bg-black rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 h-[70vh] sm:h-96 overflow-auto">
          <h1 className="text-xl sm:text-2xl font-bold text-center text-green-400 mb-2 sm:mb-4 retro-text">Message</h1>
          
          <pre className="whitespace-pre-wrap text-green-400 font-mono text-xs sm:text-sm leading-relaxed text-justify">
            {displayText || 'Loading message...'}
          </pre>
          
          {!showFullMessage && (
            <div className="mt-4 flex justify-center">
              <button 
                onClick={() => setShowFullMessage(true)}
                className="bg-blue-500 px-4 py-2 rounded-lg text-white retro-text text-xs"
              >
                SKIP
              </button>
            </div>
          )}
        </div>
        
        <Link href="/gallery" className="block w-full bg-green-500 text-white font-bold py-2 sm:py-3 px-4 rounded-lg text-center hover:bg-green-600 transition-colors retro-button mb-2 sm:mb-4 text-sm sm:text-base">
          SELANJUTNYA
        </Link>
        
        <Link href="/" className="block w-full bg-red-500 text-white font-bold py-2 sm:py-3 px-4 rounded-lg text-center hover:bg-red-600 transition-colors retro-button text-sm sm:text-base">
          KEMBALI
        </Link>
      </div>
    </div>
  );
} 