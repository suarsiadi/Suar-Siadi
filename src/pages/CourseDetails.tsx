import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { COURSES } from '../constants';
import { CheckCircle2, Clock, BookOpen, ArrowLeft, PlayCircle, Users, Star } from 'lucide-react';
import { motion } from 'motion/react';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);

  if (!course) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold">Kursus tidak ditemukan.</h2>
        <Link to="/kursus" className="text-brand-primary mt-4 inline-block underline">Kembali ke katalog</Link>
      </div>
    );
  }

  // If someone tries to access a free details page for a paid course, redirect them (optional UX choice)
  // But based on user request, paid goes directly to paid page, so we'll just show the details if they somehow land here
  
  const curiculum = [
    "Pengenalan dan Dasar-dasar",
    "Strategi dan Metodologi Utama",
    "Studi Kasus Industri Nyata",
    "Implementasi Praktis",
    "Ujian Akhir dan Sertifikasi"
  ];

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-brand-primary mb-8 transition-colors font-medium">
          <ArrowLeft size={18} /> Kembali
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-brand-primary font-bold text-xs uppercase tracking-widest">
                {course.category} • {course.isFree ? 'Gratis' : 'Berbayar'}
              </div>
              <h1 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-tight">
                {course.title}
              </h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Star className="text-orange-400 fill-orange-400" size={16} /> 4.9 (1.2k ulasan)
                </div>
                <div className="flex items-center gap-2">
                  <Users size={16} className="text-brand-primary" /> 5,402 Siswa Terdaftar
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-brand-primary" /> Terakhir diperbarui 22 April 2026
                </div>
              </div>
            </div>

            <div className="aspect-video rounded-3xl overflow-hidden bg-slate-100 shadow-xl relative group">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle size={80} className="text-white cursor-pointer" />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Deskripsi Kursus</h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                {course.description} Akademi Bisnis Digital menghadirkan kurikulum yang dirancang khusus untuk membantu Anda menguasai keahlian ini secara mendalam dan praktis. Dalam kursus ini, Anda akan belajar dari nol hingga mahir dengan bimbingan mentor yang berpengalaman di bidangnya.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Setiap modul dirancang sedemikian rupa agar mudah dipahami, baik bagi pemula maupun mereka yang ingin mempertajam kemampuan yang sudah ada. Kami berfokus pada apa yang benar-benar dibutuhkan di industri kerja saat ini.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">Kurikulum Pembelajaran</h2>
              <div className="space-y-4">
                {curiculum.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-brand-primary transition-colors">
                    <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center font-bold text-brand-primary shadow-sm group-hover:bg-brand-primary group-hover:text-white transition-all">
                      {i + 1}
                    </div>
                    <span className="font-semibold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Info */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 p-8 bg-brand-secondary rounded-[40px] border border-blue-100 space-y-8">
              <div className="space-y-2">
                <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">Harga Kursus</div>
                <div className="text-4xl font-display font-bold text-brand-primary">
                  {course.isFree ? 'Gratis' : `Rp ${course.price.toLocaleString('id-ID')}`}
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                  Daftar Sekarang
                </button>
                <div className="text-center text-xs text-slate-400 font-medium">
                  Akses selamanya • Sertifikat Kelulusan
                </div>
              </div>

              <div className="h-[1px] bg-blue-100" />

              <div className="space-y-4">
                <h4 className="font-bold text-slate-800">Apa yang Anda dapatkan:</h4>
                <ul className="space-y-3">
                  {[
                    `${course.lessons} Video Pembelajaran`,
                    'Akses di Mobile & Desktop',
                    'Forum Diskusi Siswa',
                    'Sertifikat Penyelesaian',
                    'Materi Downloadable'
                  ].map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                      <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
