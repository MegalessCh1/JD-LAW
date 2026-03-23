import { Language } from '../App';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

export default function Testimonials({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  
  const testimonials = [
    {
      name: isEn ? "Michael Chen" : "陈先生",
      role: isEn ? "Green Card Applicant" : "绿卡申请人",
      content: isEn 
        ? "The team at JD Law made my green card process incredibly smooth. They were always available to answer my questions and guided me through every step."
        : "JD Law 团队让我的绿卡申请过程异常顺利。他们随时解答我的疑问，并指导我完成每一个步骤。",
      rating: 5
    },
    {
      name: isEn ? "Sarah Williams" : "Sarah W.",
      role: isEn ? "Asylum Seeker" : "庇护申请人",
      content: isEn
        ? "I was facing a very difficult situation, but their expertise and dedication gave me hope. I couldn't have asked for better representation."
        : "我当时面临着非常困难的处境，但他们的专业知识和敬业精神给了我希望。我找不到比他们更好的代理律师了。",
      rating: 5
    },
    {
      name: isEn ? "David Lin" : "林先生",
      role: isEn ? "Business Owner" : "企业主",
      content: isEn
        ? "Professional, efficient, and highly knowledgeable. They handled our company's immigration needs flawlessly. Highly recommended."
        : "专业、高效且知识渊博。他们完美地处理了我们公司的移民需求。强烈推荐。",
      rating: 5
    }
  ];

  return (
    <section className="py-24 bg-[#faf9f7] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-[1px] bg-[#c5a059]"></div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#c5a059] uppercase">
              {isEn ? 'Client Testimonials' : '客户评价'}
            </h2>
            <div className="w-8 h-[1px] bg-[#c5a059]"></div>
          </div>
          <h3 className="text-3xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6 tracking-tight">
            {isEn ? 'What Our Clients Say' : '听听客户怎么说'}
          </h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="bg-white border border-stone-100 p-10 rounded-sm relative hover:shadow-xl hover:shadow-[#c5a059]/5 hover:border-[#c5a059]/30 transition-all duration-500 group"
            >
              <Quote size={48} className="absolute top-8 right-8 text-[#c5a059]/10 group-hover:text-[#c5a059]/20 transition-colors duration-300" />
              <div className="flex gap-1 mb-8">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#c5a059] text-[#c5a059]" />
                ))}
              </div>
              <p className="text-slate-600 leading-relaxed mb-10 font-light italic">
                "{testimonial.content}"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-sm bg-[#0a0f1c] text-white flex items-center justify-center font-serif text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif font-medium text-[#0a0f1c] tracking-wide">{testimonial.name}</h4>
                  <p className="text-xs text-[#c5a059] uppercase tracking-wider mt-1">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
