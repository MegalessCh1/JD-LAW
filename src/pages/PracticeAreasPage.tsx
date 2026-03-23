import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { ChevronRight, Scale, Heart, Users, RefreshCw, FileText, ShieldAlert, ArrowRight } from 'lucide-react';

const categoryIcons: Record<string, any> = {
  'asylum': Scale,
  'marriage': Heart,
  'family-immigration': Users,
  'student-status': RefreshCw,
  'tourist-visas': FileText,
  'other-practice-areas': ShieldAlert
};

export default function PracticeAreasPage({ lang }: { lang: Language }) {
  const t = content[lang].services;
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <main className="pt-24 min-h-screen bg-[#faf9f7] pb-24 font-sans">
      {/* Hero Section */}
      <div className="bg-[#0a0f1c] text-white py-32 relative overflow-hidden flex flex-col items-center text-center">
        <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1528287942171-fbe365d1d9cb?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center mix-blend-luminosity"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/60 via-[#0a0f1c]/80 to-[#0a0f1c]"></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c5a059] to-transparent opacity-50"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium mb-6 leading-tight tracking-tight">
              {t.title}
            </h1>
            <div className="w-24 h-[2px] bg-[#c5a059] mb-8"></div>
            <p className="text-xl text-slate-300 leading-relaxed font-light">
              {lang === 'en' 
                ? 'Dedicated legal representation for marriage-based green cards, asylum, and deportation defense.' 
                : '专注于结婚绿卡、政治庇护及递解出境辩护的专业法律代表。'}
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="space-y-0">
          {t.categories.map((category, catIndex) => {
            const categoryItems = t.items.filter(item => item.categoryId === category.id);
            const Icon = categoryIcons[category.id] || FileText;
            
            return (
              <section key={category.id} id={category.id} className="scroll-mt-32 border-b border-stone-200 py-20 last:border-0">
                {/* Category Header (Inspired by Image 1) */}
                <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-16">
                  <div className="md:w-1/4 flex flex-col items-start shrink-0">
                    <div className="text-[#c5a059] font-mono text-lg mb-6 tracking-widest font-medium">
                      {String(catIndex + 1).padStart(2, '0')}
                    </div>
                    <div className="w-20 h-20 rounded-full border border-stone-200 flex items-center justify-center text-[#0a0f1c] bg-white shadow-sm">
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="md:w-3/4">
                    <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
                      {category.title}
                    </h2>
                    <p className="text-slate-500 leading-relaxed text-lg font-light max-w-3xl">
                      {category.desc}
                    </p>
                  </div>
                </div>
                
                {/* Items Grid (Inspired by Image 2) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Link 
                        to={`/service/${item.id}`} 
                        className="group flex flex-col bg-white border border-stone-200 hover:shadow-xl transition-all duration-300 h-full"
                      >
                        <div className="p-8 flex-grow flex flex-col items-center text-center">
                          {/* Circle Badge with Text */}
                          <div className="w-24 h-24 rounded-full bg-[#8b2e2e] text-white flex items-center justify-center p-3 mb-6 group-hover:bg-[#c5a059] transition-colors duration-300 shadow-md">
                            <span className="text-sm font-medium leading-tight text-center line-clamp-3">
                              {item.title}
                            </span>
                          </div>
                          <h4 className="text-xl font-serif font-medium text-[#0a0f1c] mb-3 group-hover:text-[#8b2e2e] transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-slate-500 text-sm font-light leading-relaxed">
                            {item.shortDesc}
                          </p>
                        </div>
                        {/* Bottom Button */}
                        <div className="w-full bg-[#3f3a3a] text-white py-4 flex items-center justify-center gap-2 text-sm font-medium tracking-widest uppercase group-hover:bg-[#0a0f1c] transition-colors duration-300">
                          {lang === 'en' ? 'Start Application' : '开始申请'}
                          <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </section>
            );
          })}

          {/* Process Section */}
          <section className="pt-24 pb-12 border-t border-stone-200 mt-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-serif font-medium text-[#0a0f1c] mb-4">
                {lang === 'en' ? 'Our Process' : '我们的服务流程'}
              </h2>
              <div className="w-16 h-[2px] bg-[#c5a059] mx-auto"></div>
            </div>

            <div className="max-w-4xl mx-auto space-y-8">
              {/* Step 1 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white border border-stone-200 p-8 text-center shadow-sm"
              >
                <div className="inline-block bg-[#666666] text-white px-8 py-2 text-sm md:text-base font-medium tracking-wider mb-6">
                  {lang === 'en' ? 'Step 1: Initial Contact' : '一，见面联系或者电话联系'}
                </div>
                <p className="text-slate-600 font-light leading-relaxed">
                  {lang === 'en' 
                    ? 'Contact us in person or by phone. Upon confirming the intention to cooperate, pay the deposit and sign the contract.' 
                    : '见面联系或者电话联系，确认合作意向后交定金并签订合同。'}
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white border border-stone-200 p-8 text-center shadow-sm"
              >
                <div className="inline-block bg-[#666666] text-white px-8 py-2 text-sm md:text-base font-medium tracking-wider mb-6">
                  {lang === 'en' ? 'Step 2: Review' : '二，审核'}
                </div>
                <p className="text-slate-600 font-light leading-relaxed">
                  {lang === 'en' 
                    ? 'We will carefully review your case. During this period, you can contact us anytime with questions, and we will also ask you questions regarding case details.' 
                    : '我们将仔细审核您的案件。在此期间，您可以随时与我们联系解答疑问，我们也会就案件细节向您提问，随时联系。'}
                </p>
              </motion.div>

              {/* Step 3 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white border border-stone-200 p-8 text-center shadow-sm"
              >
                <div className="inline-block bg-[#666666] text-white px-8 py-2 text-sm md:text-base font-medium tracking-wider mb-6">
                  {lang === 'en' ? 'Step 3: Submission' : '三，递交'}
                </div>
                <p className="text-slate-600 font-light leading-relaxed">
                  {lang === 'en' 
                    ? 'Once confirmed, we will submit your application. During the submission period, you can still contact us anytime if you have any questions.' 
                    : '确认无误后，我们将为您提交申请。在提交期间，如果您有任何问题，依然可以随时与我们联系。'}
                </p>
              </motion.div>

              {/* Step 4 */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white border border-stone-200 p-8 text-center shadow-sm"
              >
                <div className="inline-block bg-[#666666] text-white px-8 py-2 text-sm md:text-base font-medium tracking-wider mb-6">
                  {lang === 'en' ? 'Step 4: Follow Through' : '四，跟踪到底'}
                </div>
                <p className="text-slate-600 font-light leading-relaxed">
                  {lang === 'en' 
                    ? 'We will track your case through to the end. While waiting for the results, please feel free to contact us with any questions.' 
                    : '我们会对您的案件跟踪到底。在等待结果的过程中，有任何问题请随时联系我们。'}
                </p>
              </motion.div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
