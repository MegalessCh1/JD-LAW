import { Language } from '../App';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function FAQ({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  const faqs = isEn ? [
    { q: "How long does the marriage green card process take?", a: "Typically, it takes 10-14 months if the spouse is in the US, but processing times vary by USCIS field office." },
    { q: "Can I work while my asylum case is pending?", a: "Yes, you can apply for an Employment Authorization Document (EAD) 150 days after filing your asylum application." },
    { q: "What should I do if I receive an RFE?", a: "Contact an immigration attorney immediately. RFEs have strict deadlines, and a poorly prepared response can lead to a denial." },
    { q: "Do you offer payment plans?", a: "Yes, we offer flexible installment payment plans to help ease the financial burden of legal fees." }
  ] : [
    { q: "申请结婚绿卡通常需要多长时间？", a: "如果配偶在美国境内，通常需要10-14个月，但具体处理时间因移民局(USCIS)各地办事处而异。" },
    { q: "在政治庇护案件审理期间我可以工作吗？", a: "可以。在提交庇护申请150天后，您可以申请工卡(EAD)合法工作。" },
    { q: "如果我收到补充材料通知(RFE)该怎么办？", a: "请立即联系移民律师。RFE有严格的回复期限，准备不充分的回复可能会导致案件被拒。" },
    { q: "你们提供分期付款计划吗？", a: "是的，我们提供灵活的分期付款计划，以帮助减轻您的律师费经济负担。" }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-[#faf9f7] border-t border-stone-100 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-stone-100/50 to-transparent"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-[1px] bg-[#c5a059]"></div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#c5a059] uppercase">
              {isEn ? 'FAQ' : '常见问题'}
            </h2>
            <div className="w-8 h-[1px] bg-[#c5a059]"></div>
          </div>
          <h3 className="text-3xl md:text-5xl font-serif font-medium text-[#0a0f1c] tracking-tight">
            {isEn ? 'Frequently Asked Questions' : '移民申请常见问题解答'}
          </h3>
        </div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div key={index} whileHover={{ scale: 1.01 }} className="bg-white border border-stone-100 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
              <button 
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className={`font-serif text-lg transition-colors duration-300 ${openIndex === index ? 'text-[#c5a059]' : 'text-[#0a0f1c] group-hover:text-[#c5a059]'}`}>{faq.q}</span>
                <div className={`p-2 rounded-full transition-colors duration-300 ${openIndex === index ? 'bg-[#c5a059]/10' : 'bg-stone-50 group-hover:bg-[#c5a059]/5'}`}>
                  <ChevronDown className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#c5a059]' : 'text-slate-400 group-hover:text-[#c5a059]'}`} size={20} />
                </div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-slate-600 text-base leading-relaxed font-light">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
