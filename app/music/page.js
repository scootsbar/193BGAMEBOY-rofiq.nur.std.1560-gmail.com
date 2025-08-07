'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

// Playlist lagu
const PLAYLIST = [
  {
    id: 1,
    title: "Celengan Rindu",
    artist: "Fiersa Besari",
    duration: "04:06",
    file: "/music/lagu1.mp3",
    cover: "/img/music/fotocover1.jpg"
  },
  {
    id: 2,
    title: "Mangu",
    artist: "Fourtwnty",
    duration: "03:17",
    file: "/music/lagu2.mp3",
    cover: "/img/music/fotocover2.jpg"
  },
  {
    id: 3,
    title: "Penjaga Hati",
    artist: "Nadhif Basalamah",
    duration: "04:18",
    file: "/music/lagu3.mp3",
    cover: "/img/music/fotocover3.png"
  },
  {
    id: 4,
    title: "Kangen",
    artist: "Dewa 19",
    duration: "03:17",
    file: "/music/lagu4.mp3",
    cover: "/img/music/fotocover4.jpg"
  },
  {
    id: 5,
    title: "Bergema Sampai Selamanya",
    artist: "Nadhif Basalamah",
    duration: "04:12",
    file: "/music/lagu5.mp3",
    cover: "/img/music/fotocover5.jpg"
  }
];

// Fungsi untuk mengkonversi durasi format "mm:ss" menjadi detik
const convertDurationToSeconds = (duration) => {
  const [minutes, seconds] = duration.split(':').map(Number);
  return minutes * 60 + seconds;
};

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [isVolumeVisible, setIsVolumeVisible] = useState(false);
  
  const audioRef = useRef(null);
  const progressBarRef = useRef(null);
  
  const currentTrack = PLAYLIST[currentTrackIndex];
  
  useEffect(() => {
    // Reset progress when track changes
    setProgress(0);
    setCurrentTime(0);
    
    // Set durasi dari playlist ketika track berubah
    const playlistDurationInSeconds = convertDurationToSeconds(currentTrack.duration);
    setDuration(playlistDurationInSeconds);
    
    // Tambahkan timestamp ke URL untuk mencegah caching
    if (audioRef.current) {
      const timestamp = new Date().getTime();
      audioRef.current.src = `${currentTrack.file}?v=${timestamp}`;
      
      if (isPlaying) {
        audioRef.current.play().catch(err => {
          console.error("Error playing audio:", err);
        });
      }
    }
  }, [currentTrackIndex, isPlaying, currentTrack.duration, currentTrack.file]);
  
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      // Hitung progress berdasarkan durasi dari playlist, bukan dari audio.duration
      const playlistDuration = convertDurationToSeconds(currentTrack.duration);
      setProgress((audio.currentTime / playlistDuration) * 100);
    };
    
    const handleLoadedMetadata = () => {
      // Tetap gunakan durasi dari playlist
      setDuration(convertDurationToSeconds(currentTrack.duration));
    };
    
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.volume = volume;
    
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, [volume, currentTrack.duration]);
  
  const handlePlayPause = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      // Coba mainkan audio dengan error handling
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.error("Tidak bisa memainkan audio:", err);
        // Coba load ulang audio dengan nama file yang lebih generik jika gagal
        const timestamp = new Date().getTime();
        const fallbackFile = `/music/lagu${currentTrackIndex + 1}.mp3?v=${timestamp}`;
        console.log("Mencoba file alternatif:", fallbackFile);
        audioRef.current.src = fallbackFile;
        
        // Coba mainkan lagi
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch(fallbackErr => {
          console.error("Masih tidak bisa memainkan audio:", fallbackErr);
          alert("Gagal memuat file audio. Pastikan file mp3 tersedia.");
        });
      });
    }
  };
  
  const handlePrev = () => {
    const newIndex = currentTrackIndex === 0 ? PLAYLIST.length - 1 : currentTrackIndex - 1;
    setCurrentTrackIndex(newIndex);
    // Jika sedang bermain, atur ulang isPlaying agar useEffect bisa memainkan lagu baru
    if (isPlaying) {
      // Pause dulu untuk berhenti
      audioRef.current.pause();
      // useEffect akan menangani play lagu berikutnya
    }
  };
  
  const handleNext = () => {
    const newIndex = currentTrackIndex === PLAYLIST.length - 1 ? 0 : currentTrackIndex + 1;
    setCurrentTrackIndex(newIndex);
    // Jika sedang bermain, atur ulang isPlaying agar useEffect bisa memainkan lagu baru
    if (isPlaying) {
      // Pause dulu untuk berhenti
      audioRef.current.pause();
      // useEffect akan menangani play lagu berikutnya
    }
  };
  
  const handleProgressClick = (e) => {
    const progressBar = progressBarRef.current;
    const percent = (e.clientX - progressBar.getBoundingClientRect().left) / progressBar.offsetWidth;
    // Gunakan durasi dari playlist untuk menghitung waktu baru
    const playlistDuration = convertDurationToSeconds(currentTrack.duration);
    const newTime = percent * playlistDuration;
    
    audioRef.current.currentTime = newTime;
    setProgress(percent * 100);
  };
  
  const handleVolumeChange = (e) => {
    const newVolume = e.target.value / 100;
    setVolume(newVolume);
    audioRef.current.volume = newVolume;
  };
  
  const toggleVolumeControl = () => {
    setIsVolumeVisible(!isVolumeVisible);
  };
  
  const formatTime = (time) => {
    if (isNaN(time)) return "0:00";
    
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-500 to-indigo-600 p-2 sm:p-4 flex items-center justify-center">
      <div className="w-full max-w-[320px] sm:max-w-md mx-auto bg-gray-900 border-4 border-yellow-300 rounded-xl overflow-hidden shadow-2xl p-3 sm:p-6">
        <div className="retro-screen bg-black rounded-lg p-2 sm:p-4 mb-3 sm:mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-center text-green-400 mb-2 sm:mb-4 retro-text">Music Player</h1>
          
          {/* Digital Display */}
          <div className="bg-gray-800 rounded-lg p-2 sm:p-3 mb-2 sm:mb-4 border-2 border-gray-700">
            {/* Album Cover */}
            <div className="relative w-full h-32 sm:h-40 mb-2 sm:mb-4 border-2 border-gray-600 overflow-hidden">
              {/* Fallback jika gambar gagal dimuat */}
              <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                <p className="text-gray-500 text-center text-xs sm:text-sm">Cover Art</p>
              </div>
              {/* Tampilkan cover art dari file */}
              <Image 
                src={currentTrack.cover}
                alt={`${currentTrack.title} cover`}
                fill
                sizes="100%"
                style={{ objectFit: 'cover' }}
                priority
              />
            </div>
            
            {/* Track Info */}
            <div className="mb-2 sm:mb-4">
              <p className="text-center text-green-400 font-bold retro-text truncate text-sm sm:text-base">{currentTrack.title}</p>
              <p className="text-center text-yellow-300 text-xs sm:text-sm retro-text truncate">{currentTrack.artist}</p>
            </div>
            
            {/* Progress Bar */}
            <div 
              ref={progressBarRef}
              className="h-1.5 sm:h-2 bg-gray-700 rounded-full cursor-pointer mb-1 sm:mb-2 relative"
              onClick={handleProgressClick}
            >
              <div 
                className="h-full bg-green-500 rounded-full relative" 
                style={{ width: `${progress}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 sm:w-3 h-2 sm:h-3 bg-yellow-300 rounded-full"></div>
              </div>
            </div>
            
            {/* Time Display */}
            <div className="flex justify-between text-[10px] sm:text-xs text-gray-400">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
          
          {/* Cassette Animation */}
          <div className="relative w-full h-16 sm:h-20 bg-gray-800 rounded-lg p-2 mb-2 sm:mb-4 border-2 border-gray-700 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 sm:w-16 h-12 sm:h-16 border-4 border-gray-600 rounded-full relative">
                <div className={`w-full h-full flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
                  <div className="w-4 sm:w-6 h-4 sm:h-6 bg-gray-500 rounded-full"></div>
                  <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-gray-600"></div>
                </div>
              </div>
              <div className="absolute left-4 sm:left-6 w-8 sm:w-12 h-8 sm:h-12 border-4 border-gray-600 rounded-full">
                <div className={`w-full h-full ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
                  <div className="w-full h-0.5 bg-gray-600 absolute top-1/2"></div>
                </div>
              </div>
              <div className="absolute right-4 sm:right-6 w-8 sm:w-12 h-8 sm:h-12 border-4 border-gray-600 rounded-full">
                <div className={`w-full h-full ${isPlaying ? 'animate-spin' : ''}`} style={{ animationDuration: '4s' }}>
                  <div className="w-full h-0.5 bg-gray-600 absolute top-1/2"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Controls */}
          <div className="grid grid-cols-5 gap-1 sm:gap-2 mb-2 sm:mb-4">
            <button 
              onClick={handlePrev}
              className="bg-blue-500 h-8 sm:h-10 rounded-lg text-white flex items-center justify-center"
            >
              <span className="text-base sm:text-lg">⏮</span>
            </button>
            <button 
              onClick={handlePlayPause}
              className="bg-blue-500 h-8 sm:h-10 rounded-lg text-white col-span-3 flex items-center justify-center"
            >
              <span className="text-base sm:text-lg">{isPlaying ? '⏸' : '▶️'}</span>
            </button>
            <button 
              onClick={handleNext}
              className="bg-blue-500 h-8 sm:h-10 rounded-lg text-white flex items-center justify-center"
            >
              <span className="text-base sm:text-lg">⏭</span>
            </button>
          </div>
          
          {/* Volume Control */}
          <div className="flex items-center mb-2">
            <button 
              onClick={toggleVolumeControl}
              className="bg-gray-700 text-white p-1 sm:p-2 rounded-lg mr-2"
            >
              <span className="text-xs sm:text-sm">🔊</span>
            </button>
            
            {isVolumeVisible && (
              <div className="flex-1 bg-gray-700 rounded-lg h-6 flex items-center px-2">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={volume * 100} 
                  onChange={handleVolumeChange}
                  className="w-full h-1 bg-gray-600 rounded-lg appearance-none focus:outline-none volume-slider"
                />
              </div>
            )}
          </div>
          
          {/* Playlist */}
          <div className="h-40 bg-gray-800 p-2 border-2 border-gray-700 rounded-lg overflow-y-auto mb-4">
            <h2 className="text-yellow-300 font-bold mb-2 retro-text">PLAYLIST:</h2>
            {PLAYLIST.map((track, index) => (
              <div 
                key={track.id} 
                className={`flex justify-between items-center p-1 text-xs rounded ${currentTrackIndex === index ? 'bg-gray-700' : ''}`}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
              >
                <div className="flex">
                  <span className="text-gray-400 mr-2">{index + 1}.</span>
                  <span className={`${currentTrackIndex === index ? 'text-green-400' : 'text-gray-300'}`}>
                    {track.title}
                  </span>
                </div>
                <span className="text-gray-500">{track.duration}</span>
              </div>
            ))}
          </div>
        </div>
        
        <Link href="/tetris" className="block w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg text-center hover:bg-green-600 transition-colors retro-button mb-4">
          SELANJUTNYA
        </Link>
        
        <Link href="/" className="block w-full bg-red-500 text-white font-bold py-2 sm:py-3 px-4 rounded-lg text-center hover:bg-red-600 transition-colors retro-button text-xs sm:text-base">
          KEMBALI
        </Link>
      </div>
      
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        onEnded={handleNext}
        onError={(e) => {
          console.error("Audio error:", e);
          alert("Gagal memuat audio. Coba lagu lain atau periksa file audio.");
        }}
        className="hidden"
      />
      
      {/* Custom CSS untuk slider volume */}
      <style jsx global>{`
        .volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #10B981;
          cursor: pointer;
        }
        .volume-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #10B981;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
} 