import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ServicesSection({ lang }: { lang: Language }) {
  const t = content[lang].services;

  return (
    <section id="services" className="py-24 bg-[#faf9f7] font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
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

        <div className="space-y-32">
          {t.categories.map((category, catIndex) => {
            const categoryItems = t.items.filter(item => item.categoryId === category.id);
            
            return (
              <div key={category.id} id={category.id} className="scroll-mt-32">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-24">
                  {/* Category Header */}
                  <div className="md:w-1/3 shrink-0">
                    <div className="sticky top-32">
                      <div className="text-[#c5a059] font-mono text-sm mb-4 tracking-widest uppercase">
                        {String(catIndex + 1).padStart(2, '0')} // {lang === 'en' ? 'Core Practice' : '核心业务'}
                      </div>
                      <h3 className="text-3xl md:text-4xl font-serif font-medium text-[#0a0f1c] mb-6">
                        {category.title}
                      </h3>
                      <p className="text-slate-500 leading-relaxed text-lg font-light mb-8">
                        {category.desc}
                      </p>
                      
                      {/* Features/Branches List */}
                      {category.features && category.features.length > 0 && (
                        <ul className="space-y-3">
                          {category.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-slate-600 font-light">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] mt-2 shrink-0"></span>
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                  
                  {/* Items Grid */}
                  <div className="md:w-2/3">
                    <div className="grid sm:grid-cols-2 gap-6">
                      {categoryItems.map((item, index) => (
                        <Link
                          to={`/service/${item.id}`}
                          key={item.id}
                          className="group bg-white rounded-sm p-8 border border-stone-100 hover:border-[#c5a059]/30 hover:shadow-xl hover:shadow-[#c5a059]/5 transition-all duration-500 flex flex-col h-full relative cursor-pointer overflow-hidden"
                        >
                          <div className="absolute top-0 left-0 w-full h-1 bg-[#c5a059] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700 ease-out"></div>
                          <div className="mb-6 relative z-0">
                            <h4 className="text-2xl font-serif font-medium text-[#0a0f1c] mb-3 group-hover:text-[#c5a059] transition-colors duration-300">
                              {item.title}
                            </h4>
                            <p className="text-[#c5a059] font-medium text-xs mb-4 uppercase tracking-widest">
                              {item.shortDesc}
                            </p>
                            <p className="text-slate-500 text-sm leading-relaxed font-light">
                              {item.desc}
                            </p>
                          </div>
                          
                          <div className="mt-auto pt-6 border-t border-stone-100 relative z-0">
                            <span className="inline-flex items-center gap-2 text-[#0a0f1c] text-xs font-medium tracking-widest uppercase group-hover:text-[#c5a059] transition-colors duration-300">
                              {lang === 'en' ? `Learn more about ${item.title}` : `了解更多关于${item.title}的详情`}
                              <ChevronRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
