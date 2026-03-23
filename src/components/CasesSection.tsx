import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CasesSection({ lang }: { lang: Language }) {
  const t = content[lang].casesPage;

  return (
    <section id="cases" className="py-24 bg-[#faf9f7] font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
            {t.title}
          </h2>
          <div className="w-24 h-[2px] bg-[#c5a059] mx-auto mb-8"></div>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light">
            {t.subtitle}
          </p>
        </div>

        <div className="space-y-16">
          {t.items.map((item: any, index: number) => (
            <Link
              to={`/case/${item.id}`}
              key={index}
              className="group border-b border-stone-200 pb-16 relative flex flex-col md:flex-row gap-8 md:gap-16 items-start cursor-pointer block"
            >
              {/* Category & Icon */}
              <div className="flex flex-col items-start md:w-1/4 shrink-0">
                <div className="text-[#c5a059] font-mono text-sm mb-6 tracking-widest uppercase">
                  {item.category}
                </div>
                <div className="w-12 h-12 rounded-full border border-stone-200 flex items-center justify-center text-[#0a0f1c] group-hover:bg-[#0a0f1c] group-hover:text-white group-hover:border-[#0a0f1c] transition-all duration-500">
                  <CheckCircle2 size={20} strokeWidth={1.5} />
                </div>
              </div>

              {/* Content */}
              <div className="md:w-3/4 flex flex-col">
                <h3 className="text-3xl font-serif font-medium text-[#0a0f1c] mb-6 group-hover:text-[#c5a059] transition-colors duration-300 leading-tight">
                  {item.title}
                </h3>
                <p className="text-slate-500 text-lg font-light leading-relaxed mb-8">
                  {item.desc}
                </p>
                
                <div className="mt-auto">
                  <span className="inline-flex items-center gap-3 text-[#0a0f1c] text-xs font-medium tracking-widest uppercase group-hover:text-[#c5a059] transition-colors duration-300">
                    {lang === 'en' ? 'Read Full Story' : '查看详情'}
                    <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 bg-[#0a0f1c] rounded-sm p-12 text-center border border-stone-800 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-50"></div>
          <h3 className="text-3xl md:text-4xl font-serif font-medium text-white mb-6 relative z-10 tracking-tight">
            {lang === 'en' ? 'Ready to Write Your Success Story?' : '准备好书写您的成功故事了吗？'}
          </h3>
          <p className="text-slate-300 mb-10 max-w-2xl mx-auto relative z-10 font-light leading-relaxed">
            {lang === 'en' 
              ? 'Every immigration journey is unique. Contact us today to discuss how we can help you achieve your goals.' 
              : '每段移民旅程都是独一无二的。立即联系我们，探讨我们如何帮助您实现目标。'}
          </p>
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block relative z-10">
            <Link to="/contact" className="bg-[#c5a059] hover:bg-[#b38f4d] text-white px-10 py-4 rounded-sm font-medium transition-all shadow-lg hover:shadow-[#c5a059]/20 inline-flex items-center gap-3 tracking-widest uppercase text-sm">
              {lang === 'en' ? 'Schedule a Consultation' : '预约咨询'}
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
