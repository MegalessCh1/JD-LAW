import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { Heart, ShieldAlert, Scale, FileText, ArrowRight, RefreshCw, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const categoryIcons: Record<string, any> = {
  'asylum': Scale,
  'marriage': Heart,
  'family-immigration': Users,
  'student-status': RefreshCw,
  'tourist-visas': FileText,
  'other-practice-areas': ShieldAlert
};

export default function Services({ lang }: { lang: Language }) {
  const t = content[lang].services;
  
  // Split into primary (first 4) and secondary (rest)
  const primaryServices = t.categories.slice(0, 4);
  const secondaryServices = t.categories.slice(4);

  return (
    <section id="services" className="relative bg-[#faf9f7] border-y border-stone-200 overflow-hidden">
      {/* Dark Header Section with US Flag Background */}
      <div className="bg-[#0a0f1c] text-white py-24 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1528287942171-fbe365d1d9cb?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/60 via-[#0a0f1c]/80 to-[#0a0f1c]"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-6 leading-tight tracking-tight">
              {t.title}
            </h2>
            <div className="w-24 h-[2px] bg-[#c5a059] mb-8"></div>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
              {lang === 'en' 
                ? 'Dedicated legal representation for marriage-based green cards, asylum, and deportation defense.' 
                : '专注于结婚绿卡、政治庇护及递解出境辩护的专业法律代表。'}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex justify-end"
        >
          <Link to="/practice-areas" className="inline-flex items-center gap-2 text-[#0a0f1c] hover:text-[#c5a059] transition-colors group">
            <span className="font-medium tracking-widest uppercase text-xs">
              {lang === 'en' ? 'View All Services' : '查看所有服务'}
            </span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.categories.map((category: any, index: number) => {
            const Icon = categoryIcons[category.id] || FileText;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white p-8 border border-stone-200 hover:shadow-xl transition-all duration-300 relative flex flex-col h-full"
              >
                <Link to={`/practice-areas#${category.id}`} className="absolute inset-0 z-10" aria-label={`Learn more about ${category.title}`}></Link>
                
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-full bg-[#faf9f7] border border-stone-200 flex items-center justify-center text-[#0a0f1c] group-hover:bg-[#0a0f1c] group-hover:text-white transition-colors duration-300">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-[#c5a059] font-mono text-sm tracking-widest">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="text-2xl font-serif font-medium text-[#0a0f1c] mb-4 group-hover:text-[#c5a059] transition-colors duration-300">
                  {category.title}
                </h3>
                
                <p className="text-slate-500 font-light leading-relaxed mb-8 flex-grow">
                  {category.desc}
                </p>

                <div className="flex items-center text-sm font-medium tracking-widest uppercase text-[#0a0f1c] group-hover:text-[#c5a059] transition-colors mt-auto">
                  {lang === 'en' ? 'Learn More' : '了解详情'}
                  <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
