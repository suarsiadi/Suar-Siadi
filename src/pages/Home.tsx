import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Star, Users, Award, PlayCircle } from 'lucide-react';
import { COURSES } from '../constants';
import CourseCard from '../components/CourseCard';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredCourses = COURSES.slice(0, 3);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-primary/5 rounded-full blur-[100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 bg-brand-secondary text-brand-primary px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                <Star size={14} fill="currentColor" /> Terpercaya Oleh 10,000+ Siswa
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-bold leading-[1.1] tracking-tight text-slate-900">
                Kuasai <span className="text-brand-primary italic">Bisnis Digital</span> Dari Rumah.
              </h1>
              <p className="text-slate-500 text-lg sm:text-xl leading-relaxed max-w-lg">
                Pelajari keahlian yang paling dicari saat ini: Pemasaran Digital, Data Science, hingga membangun Startup Anda sendiri.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link to="/kursus" className="w-full sm:w-auto bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                  Lihat Semua Kursus <ChevronRight size={20} />
                </Link>
                <button className="w-full sm:w-auto flex items-center justify-center gap-2 text-slate-600 font-bold px-8 py-4 hover:text-brand-primary transition-colors">
                  <PlayCircle size={20} /> Lihat Tutorial Gratis
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071"
                  alt="Belajar di Rumah"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Widgets */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                    <Users size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-800">12K+</div>
                    <div className="text-xs text-slate-400 font-medium">Siswa Aktif</div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 hidden sm:block">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-orange-100 text-orange-600 rounded-xl">
                    <Award size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-800">50+</div>
                    <div className="text-xs text-slate-400 font-medium">Mentor Ahli</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-brand-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4">
              <div className="text-brand-primary font-bold text-xs uppercase tracking-[0.3em]">Unggulan Kami</div>
              <h2 className="text-4xl font-display font-bold tracking-tight text-slate-900">Kursus Terpopuler</h2>
            </div>
            <Link to="/kursus" className="text-brand-primary font-bold flex items-center gap-2 hover:translate-x-2 transition-transform">
              Lihat Kategori Lainnya <ChevronRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories / Stats */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { label: 'Kursus Online', val: '150+' },
              { label: 'Alumni Sukses', val: '5,000+' },
              { label: 'Rating Kepuasan', val: '4.9/5' },
              { label: 'Materi Terupdate', val: '100%' },
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-5xl font-display font-bold text-brand-primary tracking-tight">{stat.val}</div>
                <div className="text-slate-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
