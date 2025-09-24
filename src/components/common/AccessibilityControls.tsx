
'use client';

import { Button } from '@/components/ui/button';
import { useAccessibility } from '@/hooks/use-accessibility';
import { ZoomIn, ZoomOut } from 'lucide-react';

export default function AccessibilityControls() {
  const { increaseFontSize, decreaseFontSize } = useAccessibility();

  return (
    <div className="flex items-center gap-1">
      <Button variant="ghost" size="icon" onClick={decreaseFontSize} aria-label="Decrease font size">
        <ZoomOut className="h-5 w-5" />
      </Button>
      <Button variant="ghost" size="icon" onClick={increaseFontSize} aria-label="Increase font size">
        <ZoomIn className="h-5 w-5" />
      </Button>
    </div>
  );
}
