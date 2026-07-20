'use client';

import { useApp } from '@/contexts/AppContext';

export function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useApp();
  
  return (
    <div className={theme} style={{ colorScheme: theme }}>
      {children}
    </div>
  );
}