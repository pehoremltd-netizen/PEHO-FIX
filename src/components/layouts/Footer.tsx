import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary-500 flex items-center justify-center">
                <span className="text-dark-950 font-bold text-lg">P</span>
              </div>
              <span className="text-xl font-display font-bold gold-gradient">PEHOFIX</span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed max-w-md">
              Premium facility management and property sales platform. We connect property owners,
              buyers, and tenants with trusted professionals for seamless real estate and facility solutions.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-primary-500 mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              <li><Link href="/properties" className="text-sm text-dark-400 hover:text-primary-500 transition-colors">Browse Properties</Link></li>
              <li><Link href="/services" className="text-sm text-dark-400 hover:text-primary-500 transition-colors">Our Services</Link></li>
              <li><Link href="/auth/register" className="text-sm text-dark-400 hover:text-primary-500 transition-colors">Create Account</Link></li>
              <li><Link href="/auth/technician" className="text-sm text-dark-400 hover:text-primary-500 transition-colors">Join as Technician</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-primary-500 mb-4 uppercase tracking-wider">Contact</h3>
            <ul className="space-y-2.5 text-sm text-dark-400">
              <li>Lagos, Nigeria</li>
              <li>info@pehofix.com</li>
              <li>+234 800 000 0000</li>
            </ul>
          </div>
        </div>

        <div className="premium-divider mt-10 mb-6" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-dark-500">&copy; {new Date().getFullYear()} PEHOFIX. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-dark-500 hover:text-dark-400 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-xs text-dark-500 hover:text-dark-400 cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
