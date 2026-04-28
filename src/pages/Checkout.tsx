import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { ShieldCheck, CreditCard, ArrowLeft, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = COURSES.find(c => c.id === id);
  const [step, setStep] = React.useState(1);

  if (!course) {
    return <div className="pt-32 text-center">Kursus tidak ditemukan.</div>;
  }

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50 font-sans">
      <div className="max-w-4xl mx-auto px-4">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-brand-primary mb-8 transition-colors font-medium">
          <ArrowLeft size={18} /> Kembali
        </button>

        {step === 1 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Purchase Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 space-y-8"
            >
              <h2 className="text-2xl font-bold text-slate-800">Detail Pembayaran</h2>
              
              <form onSubmit={handlePayment} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Pilih Metode Pembayaran</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button type="button" className="p-4 border-2 border-brand-primary bg-blue-50 rounded-2xl flex flex-col items-center gap-2 transition-all">
                      <CreditCard className="text-brand-primary" />
                      <span className="text-xs font-bold text-brand-primary">Transfer Bank</span>
                    </button>
                    <button type="button" className="p-4 border-2 border-slate-100 rounded-2xl flex flex-col items-center gap-2 text-slate-400 hover:border-brand-primary/20 transition-all">
                      <CreditCard />
                      <span className="text-xs font-bold">Kartu Kredit</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Nama Lengkap</label>
                    <input required type="text" placeholder="John Doe" className="w-full p-4 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-brand-primary outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Akun</label>
                    <input required type="email" placeholder="john@example.com" className="w-full p-4 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-brand-primary outline-none" />
                  </div>
                </div>

                <div className="pt-4">
                  <button type="submit" className="w-full bg-brand-primary text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                    Bayar Sekarang
                  </button>
                </div>
                
                <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-green-500" /> Transaksi Terjamin & Aman
                </div>
              </form>
            </motion.div>

            {/* Order Summary */}
            <div className="space-y-8">
              <div className="bg-brand-secondary p-8 rounded-[40px] border border-blue-100 space-y-6">
                <h3 className="font-bold text-slate-800 uppercase text-xs tracking-widest">Ringkasan Pesanan</h3>
                <div className="flex gap-4">
                  <img src={course.image} className="w-20 h-20 rounded-2xl object-cover shrink-0" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-slate-800 leading-tight">{course.title}</h4>
                    <p className="text-xs text-slate-500 mt-1">{course.category}</p>
                  </div>
                </div>
                
                <div className="h-[1px] bg-blue-100" />
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Harga Kursus</span>
                    <span className="font-bold text-slate-800">Rp {Number(course.price).toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Biaya Layanan</span>
                    <span className="font-bold text-brand-primary">Gratis</span>
                  </div>
                  <div className="h-[1px] bg-blue-100 my-2" />
                  <div className="flex justify-between text-lg font-bold">
                    <span className="text-brand-dark">Total</span>
                    <span className="text-brand-primary underline decoration-2 underline-offset-4">Rp {Number(course.price).toLocaleString('id-ID')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-12 rounded-[48px] shadow-2xl border border-slate-100 text-center max-w-xl mx-auto space-y-8"
          >
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle size={48} />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-display font-bold text-slate-900">Pembayaran Berhasil!</h2>
              <p className="text-slate-500 leading-relaxed">
                Selamat! Anda telah terdaftar di kursus <strong>{course.title}</strong>. Materi Anda sudah dapat diakses di dashboard belajar.
              </p>
            </div>
            <div className="pt-8">
              <Link to="/kursus" className="bg-brand-primary text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 inline-block">
                Mulai Belajar Sekarang
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
