'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import { api, setStoredToken } from '@/lib/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      const data = await api<{ token: string }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });
      setStoredToken(data.token);
      router.push('/dashboard/client');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  return (
    <>
      <Header />
      <main className="min-h-screen flex items-center justify-center pt-20 pb-16">
        <div className="w-full max-w-md px-4">
          <div className="glass-panel p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-display font-bold gold-gradient">Create Account</h1>
              <p className="text-sm text-dark-400 mt-2">Join PEHOFIX today</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-dark-200 mb-1.5">First Name</label>
                  <input type="text" value={form.firstName} onChange={e => updateField('firstName', e.target.value)} className="input-premium" placeholder="John" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-200 mb-1.5">Last Name</label>
                  <input type="text" value={form.lastName} onChange={e => updateField('lastName', e.target.value)} className="input-premium" placeholder="Doe" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-1.5">Email</label>
                <input type="email" value={form.email} onChange={e => updateField('email', e.target.value)} className="input-premium" placeholder="you@example.com" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-1.5">Phone (Optional)</label>
                <input type="tel" value={form.phone} onChange={e => updateField('phone', e.target.value)} className="input-premium" placeholder="+234 800 000 0000" />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-1.5">Password</label>
                <input type="password" value={form.password} onChange={e => updateField('password', e.target.value)} className="input-premium" placeholder="Min. 6 characters" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-200 mb-1.5">Confirm Password</label>
                <input type="password" value={form.confirmPassword} onChange={e => updateField('confirmPassword', e.target.value)} className="input-premium" placeholder="Repeat password" required />
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button type="submit" className="btn-primary w-full" disabled={loading}>
                {loading ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
            <div className="mt-6 text-center">
              <p className="text-sm text-dark-400">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-primary-500 hover:text-primary-400 font-medium">Sign in</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
