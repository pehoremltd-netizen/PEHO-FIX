'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, setStoredToken } from '@/lib/api';

interface UserInfo {
  firstName: string;
  lastName: string;
  role: string;
  email: string;
}

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<UserInfo | null>(null);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
    api('/api/auth/me')
      .then(data => setUser(data))
      .catch(() => setUser(null));
  }, []);

  const handleLogout = async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setStoredToken(null);
    setUser(null);
    router.push('/');
    router.refresh();
  };

  if (!mounted) return null;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-primary-500 flex items-center justify-center">
              <span className="text-dark-950 font-bold text-lg">P</span>
            </div>
            <span className="text-xl font-display font-bold gold-gradient">PEHOFIX</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-dark-200 hover:text-primary-500 transition-colors">Home</Link>
            <Link href="/properties" className="text-sm text-dark-200 hover:text-primary-500 transition-colors">Properties</Link>
            <Link href="/services" className="text-sm text-dark-200 hover:text-primary-500 transition-colors">Services</Link>
            {user && (
              <Link
                href={user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/client'}
                className="text-sm text-dark-200 hover:text-primary-500 transition-colors"
              >
                Dashboard
              </Link>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-dark-300">
                  {user.firstName} {user.lastName}
                </span>
                <button onClick={handleLogout} className="btn-ghost text-sm">Logout</button>
              </div>
            ) : (
              <>
                <Link href="/auth/login" className="btn-ghost text-sm">Sign In</Link>
                <Link href="/auth/register" className="btn-primary text-sm">Get Started</Link>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-dark-700 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark-900/95 backdrop-blur-xl border-t border-dark-700/50 animate-fadeIn">
          <div className="px-4 py-4 space-y-3">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Home</Link>
            <Link href="/properties" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Properties</Link>
            <Link href="/services" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Services</Link>
            {user ? (
              <>
                <Link href={user.role === 'ADMIN' ? '/dashboard/admin' : '/dashboard/client'} onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Dashboard</Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className="block w-full text-left px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors text-dark-300">Logout</button>
              </>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg hover:bg-dark-700 transition-colors">Sign In</Link>
                <Link href="/auth/register" onClick={() => setIsOpen(false)} className="block px-4 py-2 rounded-lg btn-primary text-center">Get Started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
