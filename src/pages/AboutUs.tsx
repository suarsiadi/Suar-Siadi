import React from 'react';
import { Target, Users, Shield, Rocket, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutUs() {
  return (
    <div className="pt-32 pb-24">
      {/* Vision & Mission */}
      <section className="mb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="text-brand-primary font-bold text-xs uppercase tracking-[0.3em]">Tentang Kami</div>
            <h1 className="text-4xl lg:text-5xl font-display font-bold tracking-tight text-slate-900 leading-tight">
              Membangun Generasi <br /> <span className="text-brand-primary italic">Digital Kreatif</span> Indonesia.
            </h1>
            <p className="text-slate-500 text-lg leading-relaxed">
              Akademi Bisnis Digital lahir dari visi untuk mendemokratisasi pendidikan bisnis modern. Kami percaya bahwa setiap orang berhak memiliki akses ke pembelajaran berkualitas yang relevan dengan kebutuhan industri saat ini.
            </p>
            
            <div className="space-y-4">
              {[
                { icon: Target, title: 'Visi Kami', desc: 'Menjadi pusat pembelajaran digital terdepan di Asia Tenggara.' },
                { icon: Rocket, title: 'Misi Kami', desc: 'Memberdayakan talenta lokal dengan skill global melalui kurikulum praktis.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="p-3 bg-white text-brand-primary rounded-xl shadow-sm h-fit">
                    <item.icon size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=2070"
                alt="Tim Kami"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-[80px] -z-10" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-display font-bold tracking-tight">Nilai-Nilai Kami</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Prinsip dasar yang membimbing kami dalam memberikan pengalaman belajar terbaik.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Shield, title: 'Kualitas Premium', desc: 'Materi disusun oleh praktisi industri yang ahli di bidangnya.' },
              { icon: Users, title: 'Komunitas Terbuka', desc: 'Ruang diskusi produktif antar siswa dan mentor untuk networking.' },
              { icon: Rocket, title: 'Hasil Nyata', desc: 'Berfokus pada implementasi praktis yang bisa langsung diterapkan.' },
            ].map((value, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-10 bg-white/5 border border-white/10 rounded-[32px] space-y-6"
              >
                <div className="flex justify-center">
                  <div className="p-4 bg-brand-primary/20 text-brand-primary rounded-full">
                    <value.icon size={32} />
                  </div>
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest">{value.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-primary rounded-[48px] p-8 lg:p-20 text-white overflow-hidden relative shadow-2xl shadow-blue-300">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-[80px]" />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 text-center lg:text-left">
                <h2 className="text-4xl lg:text-5xl font-display font-bold tracking-tight">Punya Pertanyaan?</h2>
                <p className="text-blue-100 text-lg opacity-80">Tim dukungan kami siap membantu Anda 24/7 untuk setiap pertanyaan seputar kursus dan platform.</p>
                <div className="flex flex-col gap-4 text-sm font-medium">
                  <div className="flex items-center gap-3 justify-center lg:justify-start">
                    <Mail size={18} /> halo@akademibisnis.id
                  </div>
                  <div className="flex items-center gap-3 justify-center lg:justify-start">
                    <Phone size={18} /> +62 812-3456-7890
                  </div>
                  <div className="flex items-center gap-3 justify-center lg:justify-start">
                    <MapPin size={18} /> Jakarta, Indonesia
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-3xl p-8 text-slate-800">
                <form className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Nama Lengkap</label>
                      <input type="text" className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-primary focus:outline-none" />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email</label>
                      <input type="email" className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-primary focus:outline-none" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Pesan</label>
                    <textarea rows={4} className="w-full bg-slate-50 border-none rounded-xl p-3 text-sm focus:ring-2 focus:ring-brand-primary focus:outline-none" />
                  </div>
                  <button className="w-full bg-brand-primary text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-100 uppercase text-xs tracking-widest">
                    Kirim Pesan
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
