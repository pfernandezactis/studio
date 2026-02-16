"use client";

import React, { createContext, useState, useContext, useEffect } from 'react';
import Logo from "@/components/logo";
import { cn } from '@/lib/utils';

type FormThemeContextType = {
  setTheme: (theme: string) => void;
  loading: boolean;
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

  if (loading) {
    return (
       <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-100 dark:bg-slate-900">
          <div className="animate-pulse">
            <Logo width={240} height={53} className="grayscale opacity-60" />
          </div>
        </div>
    )
  }

  return (
    <FormThemeContext.Provider value={{ theme, setTheme, loading, setLoading }}>
      <div className={cn(
        "flex flex-col min-h-screen items-center transition-all duration-500", 
        theme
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
