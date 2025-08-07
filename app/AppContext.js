'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Buat context untuk state global
const AppContext = createContext();

// Provider component untuk state global
export function AppProvider({ children }) {
  // State untuk mengontrol apakah loading screen perlu ditampilkan
  const [showLoadingScreen, setShowLoadingScreen] = useState(false);
  const pathname = usePathname();

  // Cek kondisi untuk menampilkan loading screen pada halaman utama (/)
  useEffect(() => {
    // Kita hanya perlu menangani loading screen pada halaman utama
    if (pathname !== '/') {
      setShowLoadingScreen(false);
      return;
    }

    // Pada halaman utama, periksa apakah ini adalah navigasi internal atau refresh/load baru

    // 1. Cek apakah ada flag navigasi di sessionStorage
    const isNavigatingBack = sessionStorage.getItem('isNavigatingInApp') === 'true';

    if (isNavigatingBack) {
      // Jika ini navigasi balik dari halaman lain dalam aplikasi, jangan tampilkan loading
      setShowLoadingScreen(false);
    } else {
      // Jika ini load pertama atau refresh, tampilkan loading
      setShowLoadingScreen(true);
    }

    // Selalu reset flag navigasi karena sudah digunakan
    sessionStorage.removeItem('isNavigatingInApp');
  }, [pathname]);

  // Fungsi untuk menandai loading selesai
  const completeLoading = () => {
    setShowLoadingScreen(false);
  };
  
  // Ketika user bernavigasi menggunakan Link, atur flag di sessionStorage
  useEffect(() => {
    // Mendaftarkan fungsi pada window.history.pushState
    const handleNavigation = () => {
      sessionStorage.setItem('isNavigatingInApp', 'true');
    };

    // Fungsi untuk memantau klik Link (yang akan memanggil pushState)
    const captureNavigationEvents = () => {
      const originalPushState = window.history.pushState;
      
      window.history.pushState = function(...args) {
        handleNavigation();
        return originalPushState.apply(this, args);
      };
      
      return () => {
        window.history.pushState = originalPushState;
      };
    };

    // Pasang dan lepas event listener
    const cleanup = captureNavigationEvents();
    
    return cleanup;
  }, []);
  
  // Value yang disediakan oleh context
  const value = {
    showLoadingScreen,
    completeLoading,
  };
  
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook untuk menggunakan context
export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
} 