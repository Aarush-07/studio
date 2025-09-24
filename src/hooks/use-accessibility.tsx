
'use client';

import React, { createContext, useContext, useState, ReactNode, useLayoutEffect, useCallback } from 'react';

type FontSize = 'sm' | 'base' | 'lg';
const fontSizes: FontSize[] = ['sm', 'base', 'lg'];

interface AccessibilityContextType {
  fontSize: FontSize;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider = ({ children }: { children: ReactNode }) => {
  const [fontSize, setFontSize] = useState<FontSize>('base');

  useLayoutEffect(() => {
    const root = document.documentElement;
    fontSizes.forEach(size => root.classList.remove(`text-${size}`));
    root.classList.add(`text-${fontSize}`);
  }, [fontSize]);
  
  const increaseFontSize = useCallback(() => {
    const currentIndex = fontSizes.indexOf(fontSize);
    if (currentIndex < fontSizes.length - 1) {
      setFontSize(fontSizes[currentIndex + 1]);
    }
  }, [fontSize]);
  
  const decreaseFontSize = useCallback(() => {
    const currentIndex = fontSizes.indexOf(fontSize);
    if (currentIndex > 0) {
      setFontSize(fontSizes[currentIndex - 1]);
    }
  }, [fontSize]);


  return (
    <AccessibilityContext.Provider value={{ fontSize, increaseFontSize, decreaseFontSize }}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
