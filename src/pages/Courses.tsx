import React from 'react';
import { COURSES } from '../constants';
import CourseCard from '../components/CourseCard';
import { Search, Filter } from 'lucide-react';
import { motion } from 'motion/react';

export default function Courses() {
  const [activeCategory, setActiveCategory] = React.useState('Semua');
  const [searchTerm, setSearchTerm] = React.useState('');

  const categories = ['Semua', 'Marketing', 'Tech', 'Business', 'Remote'];

  const filteredCourses = COURSES.filter(course => {
    const matchesCategory = activeCategory === 'Semua' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl lg:text-5xl font-display font-bold tracking-tight text-slate-900">
            Eksplorasi <span className="text-brand-primary">Kursus Digital</span>
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Temukan kursus yang tepat untuk meningkatkan karir Anda. Dari dasar-dasar hingga tingkat ahli, kami menyediakan materi berkualitas tinggi.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between">
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-primary text-white shadow-lg shadow-blue-100'
                    : 'bg-white text-slate-500 hover:bg-slate-100'
                }`}
              >
                {cat === 'Semua' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Cari Kursus..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-slate-100 rounded-full py-3 pl-12 pr-6 text-sm focus:ring-2 focus:ring-brand-primary focus:outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Course Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="text-slate-400 mb-4 flex justify-center">
              <Filter size={48} />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Kursus tidak ditemukan</h3>
            <p className="text-slate-500">Coba gunakan kata kunci atau kategori yang berbeda.</p>
          </div>
        )}
      </div>
    </div>
  );
}
