"use client";

import React, { createContext, useState, useContext, useEffect } from 'react';
import Logo from "@/components/logo";
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Contrast } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type FormThemeContextType = {
  theme: string;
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
  const [isHighContrast, setIsHighContrast] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', isHighContrast);
    return () => {
        document.documentElement.classList.remove('high-contrast');
    };
  }, [isHighContrast]);

  return (
    <FormThemeContext.Provider value={{ theme, setTheme, loading, setLoading }}>
      <TooltipProvider>
        {/* The children are always in the DOM tree, allowing their useEffect hooks to run. */}
        {/* The visibility of the layout is controlled by the `loading` state. */}
        <div style={{ visibility: loading ? 'hidden' : 'visible' }}>
          <div className={cn(
            "flex flex-col min-h-screen items-center transition-all duration-500", 
            isHighContrast ? 'bg-background' : theme
          )}>
            <main className="w-full flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8">
              {children}
            </main>
            <footer className="py-8 w-full max-w-2xl mx-auto flex justify-center items-center text-sm text-muted-foreground px-4">
               <div className="flex items-center gap-4">
                <Logo width={140} height={32} />
                {!loading && (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full text-muted-foreground hover:text-foreground"
                        onClick={() => setIsHighContrast(prev => !prev)}
                        aria-pressed={isHighContrast}
                      >
                        <Contrast className="h-5 w-5" />
                        <span className="sr-only">Activar/desactivar alto contraste</span>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="top">
                      <p>{isHighContrast ? 'Desactivar' : 'Activar'} alto contraste</p>
                    </TooltipContent>
                  </Tooltip>
                )}
              </div>
            </footer>
          </div>
        </div>

        {/* The loading indicator is shown on top when loading is true */}
        {loading && (
          <div className={cn(
            "fixed inset-0 z-50 flex items-center justify-center",
            isHighContrast ? "bg-background" : "bg-slate-100 dark:bg-slate-900"
            )}>
            <div className="animate-pulse">
              <Logo width={240} height={53} className="grayscale opacity-60" />
            </div>
          </div>
        )}
      </TooltipProvider>
    </FormThemeContext.Provider>
  );
};
