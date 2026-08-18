import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MIZAN Control | لوحة تحكم ميزان للإنترنت المنزلي',
  description: 'لوحة التحكم الإدارية لمالك نظام ميزان لإدارة استهلاك الإنترنت والحصص المنزلية والأجهزة المتصلة.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-[#F6F7F2] text-[#151515] antialiased selection:bg-[#C8F24A] selection:text-[#151515] font-['IBM_Plex_Sans_Arabic',sans-serif] min-h-screen">
        {children}
      </body>
    </html>
  );
}

