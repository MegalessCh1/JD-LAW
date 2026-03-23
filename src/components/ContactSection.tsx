import { Language } from '../App';
import { content } from '../content';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactSection({ lang }: { lang: Language }) {
  const t = content[lang].contact;

  return (
    <section id="contact" className="py-24 bg-white font-sans border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif font-medium text-[#0a0f1c] mb-6">
            {t.title}
          </h2>
          <div className="w-24 h-[2px] bg-[#c5a059] mx-auto mb-8"></div>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed font-light mb-6">
            {t.intro1}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Information */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div>
              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="bg-stone-50 p-4 rounded-full text-[#c5a059] border border-stone-200 group-hover:bg-[#0a0f1c] group-hover:text-white group-hover:border-[#0a0f1c] transition-all duration-300">
                    <Phone size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium tracking-widest uppercase text-[#0a0f1c] mb-2">{t.phoneLabel}</h4>
                    <p className="text-slate-500 font-light leading-relaxed">
                      {t.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="bg-stone-50 p-4 rounded-full text-[#c5a059] border border-stone-200 group-hover:bg-[#0a0f1c] group-hover:text-white group-hover:border-[#0a0f1c] transition-all duration-300">
                    <Mail size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium tracking-widest uppercase text-[#0a0f1c] mb-2">{t.emailLabel}</h4>
                    <p className="text-slate-500 font-light leading-relaxed">
                      {t.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="bg-stone-50 p-4 rounded-full text-[#c5a059] border border-stone-200 group-hover:bg-[#0a0f1c] group-hover:text-white group-hover:border-[#0a0f1c] transition-all duration-300">
                    <MapPin size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium tracking-widest uppercase text-[#0a0f1c] mb-2">{t.addressLabel}</h4>
                    <p className="text-slate-500 font-light leading-relaxed">
                      {t.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="bg-stone-50 p-4 rounded-full text-[#c5a059] border border-stone-200 group-hover:bg-[#0a0f1c] group-hover:text-white group-hover:border-[#0a0f1c] transition-all duration-300">
                    <Clock size={24} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium tracking-widest uppercase text-[#0a0f1c] mb-2">{lang === 'en' ? 'Office Hours' : '办公时间'}</h4>
                    <p className="text-slate-500 font-light leading-relaxed">
                      {t.intro2}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full min-h-[400px] bg-stone-100 rounded-sm overflow-hidden border border-stone-200"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.497552945145!2d-118.0560232!3d34.1079813!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2da924040974b%3A0x2d17411624467597!2s1108%20S%20Baldwin%20Ave%2C%20Arcadia%2C%20CA%2091007!5e0!3m2!1sen!2sus!4v1709664551234!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </motion.div>
        </div>

        {/* Process Section */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-serif font-medium text-[#0a0f1c] mb-6">
              {t.processTitle}
            </h3>
            <div className="w-16 h-[2px] bg-[#c5a059] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.process.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-stone-50 p-8 rounded-sm border border-stone-200 relative"
              >
                <div className="text-5xl font-serif font-bold text-[#c5a059] opacity-20 absolute top-6 right-6">
                  {index + 1}
                </div>
                <h4 className="text-xl font-serif font-medium text-[#0a0f1c] mb-4 relative z-10">
                  {step.title.replace(/^\d+\.\s*/, '')}
                </h4>
                <p className="text-slate-500 font-light leading-relaxed relative z-10">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
