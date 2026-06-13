import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PEHOFIX | Premium Facility Management & Property Sales',
  description: 'Premium facility management and property sales platform. Expert property listings, professional facility services, and trusted property solutions.',
  keywords: 'facility management, property sales, real estate, property management, Lagos, Abuja, Nigeria',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-dark-950 text-dark-100">
        {children}
      </body>
    </html>
  );
}
