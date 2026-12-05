import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export const metadata: Metadata = {
  title: 'Pranita Financial Services | Investment, Insurance & Loan Solutions',
  description: 'Explore mutual funds, bonds, NCDs, corporate fixed deposits, MLDs, PMS, AIF, stock market investments, insurance and loan solutions with Pranita Financial Services.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}
