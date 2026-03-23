import { Language } from '../App';
import { content } from '../content';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function CaseDetail({ lang }: { lang: Language }) {
  const { id } = useParams<{ id: string }>();
  const t = content[lang].casesPage;
  
  const caseItem = t.items.find((item: any) => item.id === id);

  if (!caseItem) {
    return <Navigate to="/cases" replace />;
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
          to="/cases"
          className="inline-flex items-center text-slate-500 hover:text-[#c5a059] transition-colors mb-12 font-medium tracking-widest uppercase text-sm"
        >
          <ArrowLeft size={16} className="mr-2" />
          {lang === 'en' ? 'Back to Cases' : '返回成功案例'}
        </Link>

        <div className="bg-white p-8 md:p-16 border border-stone-200 shadow-sm">
          <div className="mb-12">
            <div className="text-[#c5a059] font-mono text-sm mb-4 tracking-widest uppercase">
              {caseItem.category}
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
              {caseItem.title}
            </h1>
            <div className="w-24 h-[2px] bg-[#c5a059] mb-8"></div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <div className="bg-stone-50 p-3 rounded-full text-[#c5a059] border border-stone-100">
              <CheckCircle2 size={24} strokeWidth={1.5} />
            </div>
            <h3 className="text-2xl font-serif font-medium text-[#0a0f1c]">
              {lang === 'en' ? 'Case Details' : '案件详情'}
            </h3>
          </div>

          <div className="prose prose-lg prose-stone max-w-none text-slate-600 leading-relaxed whitespace-pre-line font-light mb-16">
            {caseItem.fullDesc}
          </div>

          <div className="mt-16 text-center border-t border-stone-100 pt-16">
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
