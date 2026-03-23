import { Language } from '../App';
import { content } from '../content';
import Logo from './Logo';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer({ lang }: { lang: Language }) {
  const t = content[lang].footer;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0f1c] text-white pt-24 pb-8 font-sans border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Column 1: Logo & Desc */}
          <div className="lg:col-span-1">
            <Logo light className="mb-8" />
            <p className="text-slate-400 text-sm leading-relaxed mt-6 font-light">
              {t.desc}
            </p>
          </div>

          {/* Column 2: Core Services */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-8 text-white flex items-center gap-3">
              <span className="w-4 h-[1px] bg-[#c5a059]"></span>
              {t.coreServices}
            </h4>
            <ul className="space-y-4">
              {[
                { id: 'asylum', label: lang === 'en' ? 'Asylum' : '庇护' },
                { id: 'marriage', label: lang === 'en' ? 'Marriage' : '结婚' },
                { id: 'family-immigration', label: lang === 'en' ? 'Family Immigration' : '家庭移民' },
                { id: 'student-status', label: lang === 'en' ? 'Student Status' : '学生身份转换' },
                { id: 'tourist-visas', label: lang === 'en' ? 'Tourist Visas' : '旅游签证' }
              ].map((service) => (
                <li key={service.id}>
                  <motion.div whileHover={{ x: 5 }}>
                    <Link to={`/practice-areas#${service.id}`} className="text-slate-400 hover:text-[#c5a059] transition-colors flex items-center gap-3 group text-sm font-light">
                      <ArrowRight size={14} className="text-[#c5a059] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      {service.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-8 text-white flex items-center gap-3">
              <span className="w-4 h-[1px] bg-[#c5a059]"></span>
              {t.contactUs}
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-slate-400 text-sm hover:text-white transition-colors cursor-default group">
                <div className="bg-stone-800/50 p-2 rounded-lg group-hover:bg-[#c5a059]/20 transition-colors">
                  <MapPin size={16} className="text-[#c5a059] shrink-0" />
                </div>
                <span className="font-light leading-relaxed pt-1">1108 S Baldwin Ave<br/>Arcadia, CA 91010</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400 text-sm hover:text-white transition-colors cursor-default group">
                <div className="bg-stone-800/50 p-2 rounded-lg group-hover:bg-[#c5a059]/20 transition-colors">
                  <Phone size={16} className="text-[#c5a059] shrink-0" />
                </div>
                <span className="font-light">626-215-0049</span>
              </li>
              <li className="flex items-center gap-4 text-slate-400 text-sm hover:text-white transition-colors cursor-default group">
                <div className="bg-stone-800/50 p-2 rounded-lg group-hover:bg-[#c5a059]/20 transition-colors">
                  <Mail size={16} className="text-[#c5a059] shrink-0" />
                </div>
                <span className="font-light">jdimmigrationlaw@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Business Hours */}
          <div>
            <h4 className="text-sm font-semibold tracking-widest uppercase mb-8 text-white flex items-center gap-3">
              <span className="w-4 h-[1px] bg-[#c5a059]"></span>
              {t.businessHours}
            </h4>
            <div className="space-y-6 text-sm">
              <div className="hover:text-white transition-colors cursor-default group">
                <p className="text-slate-300 font-medium mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059]"></span>
                  {t.monFri}
                </p>
                <p className="text-slate-400 font-light pl-3.5">{t.monFriTime}</p>
              </div>
              <div className="hover:text-white transition-colors cursor-default group">
                <p className="text-slate-300 font-medium mb-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-600 group-hover:bg-[#c5a059] transition-colors"></span>
                  {t.weekend}
                </p>
                <p className="text-slate-400 font-light pl-3.5">{t.weekendTime}</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs font-light tracking-wide">
            &copy; {currentYear} DAVIDSON Immigration Law. {t.rights}
          </p>
          <div className="flex items-center gap-8 text-xs text-slate-500 font-light tracking-wide">
            <motion.div whileHover={{ y: -2 }}><Link to="/about" className="hover:text-[#c5a059] transition-colors">{t.about}</Link></motion.div>
            <motion.div whileHover={{ y: -2 }}><Link to="#" className="hover:text-[#c5a059] transition-colors">{t.privacy}</Link></motion.div>
            <motion.div whileHover={{ y: -2 }}><Link to="#" className="hover:text-[#c5a059] transition-colors">{t.terms}</Link></motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
