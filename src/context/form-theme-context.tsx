"use client";

import React, { createContext, useState, useContext } from 'react';
import Logo from "@/components/logo";
import { cn } from '@/lib/utils';

type FormThemeContextType = {
  setTheme: (theme: string) => void;
  setLoading: (loading: boolean) => void;
};

const FormThemeContext = createContext<FormThemeContextType | undefined>(undefined);

export const useFormTheme = () => {
  const context = useContext(FormThemeContext);
  if (!context) {
    throw new Error('useFormTheme must be used within a FormThemeProvider');
  }
  return context;
};

export const FormThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState('bg-gradient-default-form');
  const [loading, setLoading] = useState(true);

  return (
    <FormThemeContext.Provider value={{ setTheme, setLoading }}>
      {/* Loading screen is an overlay now */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-100 dark:bg-slate-900">
          <div className="animate-pulse">
            {/* Logo is bigger as requested and centered */}
            <Logo width={240} height={53} className="grayscale opacity-60" />
          </div>
        </div>
      )}
      
      {/* The main content is always rendered, but hidden during load to prevent deadlock */}
      <div className={cn(
        "flex flex-col min-h-screen items-center transition-all duration-500", 
        theme,
        loading ? "opacity-0" : "opacity-100"
      )}>
        <main className="w-full flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
          {children}
        </main>
        <footer className="py-8 w-full max-w-2xl mx-auto flex justify-center items-center text-sm text-muted-foreground px-4">
            <Logo width={140} height={32} />
        </footer>
      </div>
    </FormThemeContext.Provider>
  );
};
