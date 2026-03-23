import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero({ lang }: { lang: Language }) {
  const t = content[lang].hero;

  return (
    <section id="home" className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-white">
      <motion.div 
        animate={{ 
          y: [0, -15, 0],
          scale: [1, 1.02, 1]
        }}
        transition={{ 
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center opacity-[0.03] mix-blend-multiply pointer-events-none"
      ></motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/95 to-white pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-5 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 mb-8"
            >
              <span className="w-8 h-[1px] bg-[#c5a059]"></span>
              <span className="text-[#0a0f1c] text-xs font-medium tracking-[0.2em] uppercase">
                Immigration Law Firm
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={`text-4xl md:text-5xl lg:text-[3.5rem] font-serif font-medium text-[#0a0f1c] mb-8 tracking-tight leading-[1.15] ${lang === 'zh' ? 'break-keep' : ''}`}
            >
              {t.title}
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base md:text-lg text-slate-600 mb-8 font-light leading-relaxed max-w-lg"
            >
              {t.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mb-10"
            >
              <p className="text-sm font-medium text-[#0a0f1c] mb-4 uppercase tracking-widest">
                {lang === 'en' ? 'Our Services' : '我们的服务'}
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm text-slate-600 font-light max-w-md">
                {lang === 'en' ? (
                  <>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> Asylum</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> Marriage</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> Visas</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> Motions to Reopen</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> Green Card Renewal</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> Family Immigration</li>
                  </>
                ) : (
                  <>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> 庇护</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> 婚姻</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> 签证</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> 重新开案</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> 绿卡更新</li>
                    <li className="flex items-center gap-2"><span className="w-1 h-1 bg-[#c5a059] rounded-full"></span> 亲戚移民</li>
                  </>
                )}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8"
            >
              <Link to="/contact" className="inline-flex items-center justify-center gap-3 bg-[#0a0f1c] hover:bg-[#1a233a] text-white px-8 py-4 transition-all shadow-sm hover:shadow-md text-xs tracking-[0.15em] uppercase group">
                <span>{t.cta}</span>
                <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
              <Link to="/practice-areas" className="inline-flex items-center justify-center gap-2 bg-transparent text-[#0a0f1c] hover:text-[#c5a059] transition-colors text-xs font-medium tracking-[0.15em] uppercase group relative">
                <span>{lang === 'en' ? 'Our Services' : '我们的服务'}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#c5a059] group-hover:w-full transition-all duration-300"></span>
              </Link>
            </motion.div>
          </div>

          {/* Mobile Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="block lg:hidden w-full aspect-[4/3] mt-8 relative bg-white p-2 shadow-xl"
          >
            <div className="relative w-full h-full overflow-hidden bg-slate-100">
              <img 
                src="/third.jpg" 
                alt="Immigration Law" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 border border-black/5 pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Single Small Image (Desktop) */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:flex lg:col-span-7 h-[650px] items-center justify-end"
          >
            <div className="w-[65%] aspect-[4/5] relative bg-white p-3 shadow-2xl">
              <div className="relative w-full h-full overflow-hidden bg-slate-100">
                <img 
                  src="/third.jpg" 
                  alt="Law Firm" 
                  className="w-full h-full object-cover transition-transform duration-1000 ease-in-out hover:scale-105"
                />
                <div className="absolute inset-0 border border-black/5 pointer-events-none"></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
