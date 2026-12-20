import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TravelHub',
  description: 'Turizm və səyahət rezervasiya platforması'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}