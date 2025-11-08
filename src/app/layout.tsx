import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { TriviaProvider } from '@/context/TriviaContext';
import HeaderPuntaje from '@/components/HeaderPuntaje';

const inter = Inter({ subsets: ['latin'] });
export const metadata: Metadata = {
  title: 'Trivia App',
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
    <body className={`${inter.className} bg-slate-900 text-white`}>
    <TriviaProvider>
    <HeaderPuntaje />
    <main>{children}</main>
    </TriviaProvider>
    </body>
    </html>
  );
}