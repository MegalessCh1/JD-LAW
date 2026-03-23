import { Language } from '../App';
import About from '../components/About';
import { motion } from 'motion/react';
import { GraduationCap, Scale, Globe } from 'lucide-react';

export default function AboutPage({ lang }: { lang: Language }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24 min-h-screen bg-white font-sans"
    >
      <About lang={lang} />

      {/* Attorney Details Section */}
      <section className="py-24 bg-[#faf9f7] border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-medium text-[#0a0f1c] mb-4">
              {lang === 'en' ? 'Our Attorney' : '我们的律师'}
            </h2>
            <div className="w-16 h-[2px] bg-[#c5a059] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Education */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 border border-stone-200 shadow-sm"
            >
              <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center mb-6 text-[#c5a059] border border-stone-100">
                <GraduationCap size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-medium text-[#0a0f1c] mb-6">
                {lang === 'en' ? 'Education' : '教育背景'}
              </h3>
              <ul className="space-y-4 text-slate-600 font-light text-sm leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'University of San Diego School of Law, J.D.' : '圣地亚哥大学法学院，法学博士'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'University of Pennsylvania, B.A.' : '宾夕法尼亚大学，文学士'}</span>
                </li>
              </ul>
            </motion.div>

            {/* Admissions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 border border-stone-200 shadow-sm"
            >
              <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center mb-6 text-[#c5a059] border border-stone-100">
                <Scale size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-medium text-[#0a0f1c] mb-6">
                {lang === 'en' ? 'Admissions' : '执业资格'}
              </h3>
              <ul className="space-y-4 text-slate-600 font-light text-sm leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'Supreme Court of California' : '加利福尼亚州最高法院'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'U.S. Court of Appeals for the Ninth Circuit' : '美国联邦第九巡回上诉法院'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'U.S. District Court for the Central District of California' : '美国加利福尼亚中区联邦地区法院'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'U.S. District Court for the Southern District of California' : '美国加利福尼亚南区联邦地区法院'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'U.S. District Court for the Eastern District of California' : '美国加利福尼亚东区联邦地区法院'}</span>
                </li>
              </ul>
            </motion.div>

            {/* Languages */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 border border-stone-200 shadow-sm"
            >
              <div className="w-12 h-12 bg-stone-50 rounded-full flex items-center justify-center mb-6 text-[#c5a059] border border-stone-100">
                <Globe size={24} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-serif font-medium text-[#0a0f1c] mb-6">
                {lang === 'en' ? 'Languages' : '语言'}
              </h3>
              <ul className="space-y-4 text-slate-600 font-light text-sm leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'English' : '英语'}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                  <span>{lang === 'en' ? 'Spanish' : '西班牙语'}</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
