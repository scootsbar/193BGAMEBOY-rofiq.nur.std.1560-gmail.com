'use client';

import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-500 to-blue-600 p-4">
      <div className="max-w-md mx-auto bg-gray-900 border-4 border-yellow-300 rounded-xl overflow-hidden shadow-2xl p-6">
        <div className="retro-screen bg-black rounded-lg p-4 mb-6">
          <h1 className="text-2xl font-bold text-center text-green-400 mb-4 retro-text">About</h1>
          
          <div className="text-yellow-300 space-y-4 text-sm">
            <p className="leading-relaxed">
              Kado digital ini dibuat khusus untukmu dengan penuh cinta ♥
            </p>
            
            <p className="leading-relaxed">
              Terinspirasi dari masa 90-an, ketika game-game retro dan pixel art sedang populer.
            </p>
            
            <p className="leading-relaxed">
              Setiap bagian dari kado ini dibuat dengan kenangan dan momen spesial kita.
            </p>
            
            <p className="leading-relaxed">
              Gallery: Berisi foto-foto kenangan kita
            </p>
            
            <p className="leading-relaxed">
              Message: Pesan khusus dari hatiku untukmu
            </p>
            
            <p className="leading-relaxed">
              Tetris: Game klasik untuk menghiburmu
            </p>
            
            <div className="mt-6 text-center text-green-400">
              <p>Selamat Ulang Tahun!</p>
              <p className="mt-2 rainbow-text text-lg">♥ Aku Mencintaimu ♥</p>
            </div>
          </div>
        </div>
        
        <Link href="/" className="block w-full bg-red-500 text-white font-bold py-3 px-4 rounded-lg text-center hover:bg-red-600 transition-colors retro-button">
          KEMBALI
        </Link>
      </div>
    </div>
  );
} 