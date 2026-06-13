'use client';

import { useState } from 'react';
import Header from '@/components/layouts/Header';
import Footer from '@/components/layouts/Footer';
import { api } from '@/lib/api';

export default function TechnicianRegisterPage() {
  const [form, setForm] = useState({ skill: '', location: '', experience: '', phone: '', gender: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const data = await api<{ message: string; avatarImage?: string }>('/api/technicians/register', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSuccess(data.message);
      setAvatarPreview(data.avatarImage || '');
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
      <main className="min-h-screen pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4 py-12">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-display font-bold gold-gradient">Join as Technician</h1>
            <p className="text-dark-400 mt-2">Register your skills and become part of our verified workforce</p>
          </div>

          {!success ? (
            <div className="glass-panel p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Skill / Specialization</label>
                    <select value={form.skill} onChange={e => updateField('skill', e.target.value)} className="select-premium" required>
                      <option value="">Select skill</option>
                      <option value="plumbing">Plumbing</option>
                      <option value="electrical">Electrical</option>
                      <option value="hvac">HVAC</option>
                      <option value="cleaning">Cleaning</option>
                      <option value="painting">Painting</option>
                      <option value="carpentry">Carpentry</option>
                      <option value="landscaping">Landscaping</option>
                      <option value="general">General Maintenance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Location (City/Area)</label>
                    <input type="text" value={form.location} onChange={e => updateField('location', e.target.value)} className="input-premium" placeholder="e.g., Lekki, Lagos" required />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Experience Level</label>
                    <select value={form.experience} onChange={e => updateField('experience', e.target.value)} className="select-premium" required>
                      <option value="">Select level</option>
                      <option value="BEGINNER">Beginner (1-2 years)</option>
                      <option value="INTERMEDIATE">Intermediate (3-5 years)</option>
                      <option value="EXPERT">Expert (6+ years)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-dark-200 mb-1.5">Gender</label>
                    <select value={form.gender} onChange={e => updateField('gender', e.target.value)} className="select-premium" required>
                      <option value="">Select gender</option>
                      <option value="MALE">Male</option>
                      <option value="FEMALE">Female</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-200 mb-1.5">Phone Number</label>
                  <input type="tel" value={form.phone} onChange={e => updateField('phone', e.target.value)} className="input-premium" placeholder="+234 800 000 0000" required />
                  <p className="text-xs text-dark-500 mt-1">This will remain private and not visible to the public</p>
                </div>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button type="submit" className="btn-primary w-full" disabled={loading}>
                  {loading ? 'Submitting...' : 'Submit Registration'}
                </button>
              </form>
            </div>
          ) : (
            <div className="glass-panel p-8 text-center">
              <div className="w-20 h-20 rounded-full bg-primary-500/10 border border-primary-500/20 flex items-center justify-center mx-auto">
                <svg className="w-10 h-10 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              {avatarPreview && (
                <div className="mt-4 flex justify-center">
                  <img src={avatarPreview} alt="Generated avatar" className="w-24 h-24 rounded-full border-2 border-primary-500/30" />
                </div>
              )}
              <h3 className="mt-6 text-xl font-semibold text-dark-100">Registration Submitted!</h3>
              <p className="mt-2 text-dark-400">{success}</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
