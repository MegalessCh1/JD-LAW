import { Language } from '../App';
import { motion } from 'motion/react';
import { ShieldCheck, Clock, Users, Award } from 'lucide-react';

export default function WhyChooseUs({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  
  const title = isEn ? "Why Choose Us" : "为什么选择我们";
  const subtitle = isEn ? "Dedicated to Your Success" : "致力于您的成功";
  
  const features = [
    {
      icon: <ShieldCheck size={32} />,
      title: isEn ? "Expert Representation" : "专业代理",
      desc: isEn ? "Years of focused experience in complex immigration cases, including asylum and deportation defense." : "多年专注于复杂的移民案件，包括政治庇护和递解出境辩护。"
    },
    {
      icon: <Clock size={32} />,
      title: isEn ? "Timely Communication" : "及时沟通",
      desc: isEn ? "We keep you informed at every step. Our dedicated team ensures your questions are answered promptly." : "我们在每一步都让您知情。我们的专业团队确保您的问题得到及时解答。"
    },
    {
      icon: <Users size={32} />,
      title: isEn ? "Personalized Strategy" : "个性化策略",
      desc: isEn ? "Every case is unique. We develop tailored legal strategies to maximize your chances of success." : "每个案件都是独一无二的。我们制定量身定制的法律策略，以最大化您的成功机会。"
    },
    {
      icon: <Award size={32} />,
      title: isEn ? "Proven Track Record" : "卓越的成功记录",
      desc: isEn ? "A history of successful outcomes for our clients in challenging immigration situations." : "在充满挑战的移民案件中，我们为客户取得了众多成功的成果。"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-xs font-semibold tracking-[0.2em] text-[#c5a059] uppercase mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-[#c5a059]"></span>
            {subtitle}
            <span className="w-8 h-[1px] bg-[#c5a059]"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
            {title}
          </h3>
          <div className="w-24 h-[2px] bg-[#c5a059] mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-10 bg-white rounded-sm hover:border-[#c5a059]/30 hover:shadow-xl hover:shadow-[#c5a059]/5 transition-all duration-500 border border-stone-100 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-[#c5a059] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700 ease-out"></div>
              <div className="w-20 h-20 mx-auto rounded-sm bg-stone-50 flex items-center justify-center text-[#c5a059] mb-8 shadow-sm border border-stone-100 group-hover:scale-110 group-hover:bg-[#c5a059] group-hover:text-white transition-all duration-500">
                {feature.icon}
              </div>
              <h4 className="text-xl font-serif font-medium text-[#0a0f1c] mb-4 group-hover:text-[#c5a059] transition-colors duration-300">{feature.title}</h4>
              <p className="text-slate-500 font-light leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
