import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
export const metadata: Metadata = { title: 'Pranita Financial Services | Financial Services', description: 'Pranita Financial Services — information and enquiries about mutual funds, bonds, NCDs, PMS, AIF, NPS and financial planning.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body><Header />{children}<Footer /></body></html>; }
