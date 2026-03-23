import { Language } from '../App';
import { motion } from 'motion/react';

export default function Stats({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  
  const stats = [
    { value: "98%", label: isEn ? "Success Rate" : "成功率" },
    { value: "30+", label: isEn ? "Years Experience" : "年丰富经验" },
    { value: "500+", label: isEn ? "Cases Won" : "成功案例" },
    { value: "24/7", label: isEn ? "Client Support" : "客户支持" }
  ];

  return (
    <section className="bg-blue-950 py-16 border-b border-blue-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:divide-x divide-blue-800/50">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              className="text-center px-4"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-white mb-2">{stat.value}</div>
              <div className="text-blue-200 font-medium tracking-wide uppercase text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
