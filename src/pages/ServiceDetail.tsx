import { Language } from '../App';
import { content } from '../content';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ServiceDetail({ lang }: { lang: Language }) {
  const { id } = useParams<{ id: string }>();
  const t = content[lang].services;
  
  const service = t.items.find(item => item.id === id);
  const category = service ? t.categories.find(c => c.id === service.categoryId) : null;

  if (!service || !category) {
    return <Navigate to="/practice-areas" replace />;
  }

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-32 pb-24 bg-[#faf9f7] min-h-screen font-sans"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          to="/practice-areas"
          className="inline-flex items-center text-slate-500 hover:text-[#c5a059] transition-colors mb-12 font-medium tracking-widest uppercase text-sm"
        >
          <ArrowLeft size={16} className="mr-2" />
          {lang === 'en' ? 'Back to Practice Areas' : '返回业务领域'}
        </Link>

        <div className="bg-white p-8 md:p-16 border border-stone-200 shadow-sm">
          <div className="mb-12">
            <div className="text-[#c5a059] font-mono text-sm mb-4 tracking-widest uppercase">
              {category.title}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
              {service.title}
            </h1>
            <div className="w-24 h-[2px] bg-[#c5a059] mb-8"></div>
            <p className="text-xl text-slate-500 leading-relaxed font-light">
              {service.desc}
            </p>
          </div>

          <div className="prose prose-lg prose-stone max-w-none mb-16">
            {service.fullDescription.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('Our Professional') || paragraph.startsWith('我们的专业') || 
                  paragraph.startsWith('Asylum Application') || paragraph.startsWith('庇护申请') ||
                  paragraph.startsWith('Our Deep Experience') || paragraph.startsWith('我们的深入经验') ||
                  paragraph.startsWith('Family Immigration Process') || paragraph.startsWith('家庭移民流程') ||
                  paragraph.startsWith('Strategic Planning') || paragraph.startsWith('身份转换的战略') ||
                  paragraph.startsWith('Addressing Status') || paragraph.startsWith('解决身份违规')) {
                return <h3 key={idx} className="text-2xl font-serif font-medium text-[#0a0f1c] mt-12 mb-6">{paragraph}</h3>;
              }
              return <p key={idx} className="text-slate-600 font-light leading-relaxed mb-6">{paragraph}</p>;
            })}
          </div>

          <div className="bg-[#faf9f7] p-8 md:p-12 border border-stone-200">
            <h3 className="text-2xl font-serif font-medium text-[#0a0f1c] mb-8">
              {service.requirements.title}
            </h3>
            <ul className="space-y-6">
              {service.requirements.items.map((req, idx) => {
                const [title, ...descParts] = req.split(': ');
                const desc = descParts.join(': ');
                
                return (
                  <li key={idx} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-[#c5a059] shrink-0 mt-1" />
                    <div>
                      {desc ? (
                        <>
                          <span className="font-medium text-[#0a0f1c] block mb-1">{title}:</span>
                          <span className="text-slate-600 font-light leading-relaxed">{desc}</span>
                        </>
                      ) : (
                        <span className="text-slate-600 font-light leading-relaxed">{req}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
          
          <div className="mt-16 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#0a0f1c] text-white text-base font-medium hover:bg-[#c5a059] transition-colors duration-300 tracking-widest uppercase"
            >
              {lang === 'en' ? 'Schedule a Consultation' : '预约咨询'}
            </Link>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
