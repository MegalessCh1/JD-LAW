import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RecentCases({ lang }: { lang: Language }) {
  const t = content[lang].casesPage;
  const isEn = lang === 'en';
  
  // Take first 3 cases
  const recentCases = t.items.slice(0, 3);

  return (
    <section className="py-24 bg-white border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="text-xs font-bold tracking-widest text-[#c5a059] uppercase mb-4">
              {isEn ? 'Proven Results' : '卓越成果'}
            </h2>
            <h3 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] leading-tight">
              {isEn ? 'Recent Success Stories' : '近期成功案例'}
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/cases" className="inline-flex items-center gap-2 text-[#0a0f1c] hover:text-[#c5a059] transition-colors group font-medium tracking-widest uppercase text-xs">
              {isEn ? 'View All Cases' : '查看所有案例'}
              <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {recentCases.map((item: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="bg-[#faf9f7] p-10 rounded-sm border border-stone-100 hover:border-[#c5a059]/30 hover:shadow-xl hover:shadow-[#c5a059]/5 transition-all duration-500 group relative cursor-pointer"
            >
              <Link to={`/case/${item.id}`} className="absolute inset-0 z-10" aria-label={`Read full story about ${item.title}`}></Link>
              <div className="flex items-center gap-3 mb-8 relative z-0">
                <CheckCircle2 className="text-[#c5a059]" size={20} strokeWidth={1.5} />
                <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">{item.category}</span>
              </div>
              <h4 className="text-2xl font-serif font-medium text-[#0a0f1c] mb-4 group-hover:text-[#c5a059] transition-colors duration-300 relative z-0">{item.title}</h4>
              <p className="text-slate-500 font-light leading-relaxed relative z-0">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
