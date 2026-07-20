import type { Metadata } from 'next';
import { AppProvider } from '@/contexts/AppContext';
import { ThemeWrapper } from '@/components/ThemeWrapper';
import { Sidebar } from '@/components/Sidebar';
import './globals.css';

export const metadata: Metadata = {
  title: '智能设备故障诊断预测运维系统',
  description: '基于AI的智能设备故障诊断、维修和预测系统 - 沈飞',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="antialiased">
        <AppProvider>
          <ThemeWrapper>
            <div className="flex h-screen overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-hidden">{children}</main>
            </div>
          </ThemeWrapper>
        </AppProvider>
      </body>
    </html>
  );
}