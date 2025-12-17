'use client';

import ThemeBtn from '@/components/ThemeButton/ThemeButton';
import Card from '@/components/card/card';
import { useEffect, useState } from 'react';
import { ThemeProvider } from '../contexts/theme';

export default function Home() {
  
  const [themeMode,setThemeMode] = useState("light");

  const lightTheme =()=>{
    setThemeMode("light");
  }

  const darkTheme =()=>{
    setThemeMode("dark");
  }

  // ৩. HTML element-এ class যোগ করুন
  useEffect(() => {
    const htmlElement = document.querySelector('html');
    if (htmlElement) {
      htmlElement.classList.remove('light', 'dark');
      htmlElement.classList.add(themeMode);
    }
  }, [themeMode]);
  
  return (
    <ThemeProvider value={{darkTheme,lightTheme,themeMode}}>
  <div className="flex flex-wrap min-h-screen items-center">
      <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
              <ThemeBtn/>
          </div>

          <div className="w-full max-w-sm mx-auto">
            <Card/>
          </div>
      </div>
  </div>
  </ThemeProvider>
  );
}
