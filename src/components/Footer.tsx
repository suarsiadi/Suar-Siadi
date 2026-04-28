import React from 'react';
import { BookOpen, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-brand-primary rounded-lg text-white">
                <BookOpen size={20} />
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                Akademi<span className="text-brand-primary">Bisnis</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Platform pembelajaran digital terbaik untuk membekali masa depan karir Anda dengan keahlian yang relevan di industri modern.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Tautan Cepat</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-primary transition-colors">Beranda</Link></li>
              <li><Link to="/kursus" className="hover:text-brand-primary transition-colors">Semua Kursus</Link></li>
              <li><Link to="/tentang-kami" className="hover:text-brand-primary transition-colors">Tentang Kami</Link></li>
              <li><Link to="#" className="hover:text-brand-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Kategori</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="#" className="hover:text-brand-primary transition-colors">Digital Marketing</Link></li>
              <li><Link to="#" className="hover:text-brand-primary transition-colors">Startup & Bisnis</Link></li>
              <li><Link to="#" className="hover:text-brand-primary transition-colors">Data Science</Link></li>
              <li><Link to="#" className="hover:text-brand-primary transition-colors">Remote Work</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">Ikuti Kami</h4>
            <div className="flex gap-4">
              <Link to="#" className="p-2 bg-slate-800 rounded-full hover:bg-brand-primary hover:text-white transition-all">
                <Instagram size={18} />
              </Link>
              <Link to="#" className="p-2 bg-slate-800 rounded-full hover:bg-brand-primary hover:text-white transition-all">
                <Youtube size={18} />
              </Link>
              <Link to="#" className="p-2 bg-slate-800 rounded-full hover:bg-brand-primary hover:text-white transition-all">
                <Twitter size={18} />
              </Link>
              <Link to="#" className="p-2 bg-slate-800 rounded-full hover:bg-brand-primary hover:text-white transition-all">
                <Facebook size={18} />
              </Link>
            </div>
            <div className="mt-6 pt-6 border-t border-slate-800">
              <p className="text-xs">© 2026 Akademi Bisnis Digital. Hak Cipta Dilindungi.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
