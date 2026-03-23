import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesSummary({ lang }: { lang: Language }) {
  const t = content[lang].services;

  return (
    <section id="services" className="py-24 bg-[#faf9f7] font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
            {t.title}
          </h2>
          <div className="w-24 h-[2px] bg-[#c5a059] mx-auto mb-8"></div>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light">
            {lang === 'en' 
              ? 'Dedicated legal representation for marriage-based green cards, asylum, and deportation defense.' 
              : '专注于结婚绿卡、政治庇护及递解出境辩护的专业法律代表。'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 border border-stone-200 hover:border-[#c5a059] transition-colors duration-300 flex flex-col h-full"
            >
              <h3 className="text-2xl font-serif font-medium text-[#0a0f1c] mb-4">
                {category.title}
              </h3>
              <p className="text-slate-500 mb-6 flex-grow">
                {category.desc}
              </p>
              
              {/* Features/Branches List */}
              {category.features && category.features.length > 0 && (
                <ul className="space-y-2 mb-8">
                  {category.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-slate-600 font-light">
                      <span className="w-1 h-1 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}
              
              <Link
                to={`/practice-areas#${category.id}`}
                className="inline-flex items-center text-[#c5a059] hover:text-[#a38047] transition-colors font-medium mt-auto"
              >
                {lang === 'en' ? 'Learn More' : '了解更多'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/practice-areas"
            className="inline-flex items-center justify-center px-8 py-4 border border-[#0a0f1c] text-base font-medium text-[#0a0f1c] hover:bg-[#0a0f1c] hover:text-white transition-colors duration-300"
          >
            {lang === 'en' ? 'View All Practice Areas' : '查看所有业务领域'}
          </Link>
        </div>
      </div>
    </section>
  );
}
