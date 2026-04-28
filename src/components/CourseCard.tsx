import React from 'react';
import { Clock, BookOpen as BookIcon, ChevronRight, ArrowRight } from 'lucide-react';
import { Course } from '../types';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface Props {
  course: Course;
}

export default function CourseCard({ course }: Props) {
  // If free, it goes to details, if paid it goes to checkout directly as requested.
  const enrollPath = course.isFree ? `/kursus/${course.id}` : `/bayar/${course.id}`;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col h-full"
    >
      <Link to={`/kursus/${course.id}`} className="relative aspect-video overflow-hidden block">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            course.isFree ? 'bg-green-500 text-white' : 'bg-brand-primary text-white'
          }`}>
            {course.isFree ? 'Gratis' : 'Berbayar'}
          </span>
        </div>
      </Link>
      
      <div className="p-7 flex flex-col flex-1">
        <div className="text-[10px] font-bold text-brand-primary uppercase tracking-widest mb-2">
          {course.category}
        </div>
        <Link to={`/kursus/${course.id}`} className="block">
          <h3 className="text-xl font-bold text-slate-800 mb-3 leading-tight group-hover:text-brand-primary transition-colors">
            {course.title}
          </h3>
        </Link>
        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed">
          {course.description}
        </p>
        
        <div className="flex items-center gap-4 mb-8 text-[11px] text-slate-400 font-medium">
          <div className="flex items-center gap-1">
            <BookIcon size={14} className="text-brand-primary" />
            {course.lessons} Materi
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} className="text-brand-primary" />
            {course.duration}
          </div>
        </div>

        <div className="mt-auto space-y-3">
          <Link 
            to={enrollPath}
            className="w-full bg-brand-primary text-white py-3.5 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100 uppercase tracking-widest"
          >
            Daftar Sekarang <ArrowRight size={14} />
          </Link>
          <Link 
            to={`/kursus/${course.id}`}
            className="w-full text-slate-400 text-[10px] font-bold text-center block uppercase tracking-widest hover:text-brand-primary transition-colors py-1"
          >
            Lihat Kurikulum
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
