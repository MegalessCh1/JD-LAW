import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About({ lang }: { lang: Language }) {
  const t = content[lang].about;
  const firmT = content[lang].firmProfile;

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-[1px] bg-[#c5a059]"></div>
              <span className="text-[#c5a059] text-xs font-bold tracking-[0.2em] uppercase">
                {t.title}
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-4">
              {t.lawyerName}
            </h2>
            <p className="text-xl text-slate-500 font-serif italic mb-10">
              {t.lawyerTitle}
            </p>
            
            <div className="prose prose-lg text-slate-600 font-light leading-relaxed mb-12">
              <p className="text-2xl text-[#0a0f1c] font-serif font-medium leading-snug mb-8">
                "{t.lawyerDesc}"
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 mb-12 pt-10 border-t border-stone-100">
              <div>
                <h4 className="text-[#0a0f1c] font-medium mb-4 uppercase tracking-widest text-xs">{firmT.subtitle}</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-slate-600 font-light">
                    <CheckCircle2 size={16} className="text-[#c5a059] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{firmT.desc1}</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-[#0a0f1c] font-medium mb-4 uppercase tracking-widest text-xs">{lang === 'en' ? 'Complex Case Focus' : '专注疑难案件'}</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-slate-600 font-light">
                    <CheckCircle2 size={16} className="text-[#c5a059] shrink-0 mt-0.5" strokeWidth={2} />
                    <span>{firmT.desc2}</span>
                  </li>
                </ul>
              </div>
            </div>

            <Link to="/contact" className="inline-flex items-center gap-3 bg-[#0a0f1c] hover:bg-[#1a233a] text-white px-8 py-4 transition-all shadow-sm hover:shadow-md text-xs tracking-[0.15em] uppercase group">
              <span>{lang === 'en' ? 'Contact Us' : '联系我们'}</span>
              <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[3/4] relative bg-white p-3 shadow-2xl">
              <div className="relative w-full h-full overflow-hidden bg-slate-100">
                <img 
                  src="/lawyer.jpg" 
                  alt="John Davidson" 
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-in-out hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800";
                  }}
                />
                <div className="absolute inset-0 border border-black/5 pointer-events-none"></div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-[#c5a059]/30 -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-[#c5a059]/30 -z-10"></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
