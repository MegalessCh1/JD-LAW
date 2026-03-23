import { Language } from '../App';
import { content } from '../content';
import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Navbar({ lang, setLang }: { lang: Language, setLang: (l: Language) => void }) {
  const t = content[lang].nav;
  const [isOpen, setIsOpen] = useState(false);

  const toggleLang = () => setLang(lang === 'en' ? 'zh' : 'en');

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-stone-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          <Logo className="flex-shrink-0" />
          <div className="hidden xl:block">
            <div className="ml-10 flex items-center space-x-4 xl:space-x-8">
              <motion.div whileHover={{ scale: 1.05 }}><Link to="/" className="text-[#0a0f1c] hover:text-[#c5a059] transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-widest uppercase whitespace-nowrap">{t.home}</Link></motion.div>
              <motion.div whileHover={{ scale: 1.05 }}><Link to="/about" className="text-[#0a0f1c] hover:text-[#c5a059] transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-widest uppercase whitespace-nowrap">{t.about}</Link></motion.div>
              <motion.div whileHover={{ scale: 1.05 }}><Link to="/practice-areas" className="text-[#0a0f1c] hover:text-[#c5a059] transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-widest uppercase whitespace-nowrap">{t.services}</Link></motion.div>
              <motion.div whileHover={{ scale: 1.05 }}><Link to="/cases" className="text-[#0a0f1c] hover:text-[#c5a059] transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-widest uppercase whitespace-nowrap">{t.cases}</Link></motion.div>
              <motion.div whileHover={{ scale: 1.05 }}><Link to="/contact" className="text-[#0a0f1c] hover:text-[#c5a059] transition-colors px-3 py-2 rounded-md text-sm font-medium tracking-widest uppercase whitespace-nowrap">{t.contact}</Link></motion.div>
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={toggleLang} className="flex items-center gap-2 text-[#0a0f1c] hover:text-[#c5a059] transition-colors px-5 py-2.5 rounded-sm text-sm font-medium border border-[#0a0f1c]/10 hover:border-[#c5a059]/30 hover:bg-[#c5a059]/5 tracking-widest uppercase whitespace-nowrap">
                <Globe size={16} />
                {lang === 'en' ? '中文' : 'English'}
              </motion.button>
            </div>
          </div>
          <div className="-mr-2 flex xl:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-slate-500 hover:text-[#c5a059] hover:bg-stone-50 focus:outline-none transition-colors">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-white border-b border-stone-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              <Link to="/" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-sm text-base font-medium text-slate-700 hover:text-[#c5a059] hover:bg-stone-50 transition-colors">{t.home}</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-sm text-base font-medium text-slate-700 hover:text-[#c5a059] hover:bg-stone-50 transition-colors">{t.about}</Link>
              <Link to="/practice-areas" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-sm text-base font-medium text-slate-700 hover:text-[#c5a059] hover:bg-stone-50 transition-colors">{t.services}</Link>
              <Link to="/cases" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-sm text-base font-medium text-slate-700 hover:text-[#c5a059] hover:bg-stone-50 transition-colors">{t.cases}</Link>
              <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-4 py-3 rounded-sm text-base font-medium text-slate-700 hover:text-[#c5a059] hover:bg-stone-50 transition-colors">{t.contact}</Link>
              <div className="pt-4 mt-2 border-t border-stone-100">
                <button onClick={() => { toggleLang(); setIsOpen(false); }} className="flex w-full items-center justify-center gap-2 px-4 py-3 rounded-sm text-base font-medium text-slate-700 hover:text-[#c5a059] hover:bg-stone-50 transition-colors border border-stone-200">
                  <Globe size={18} />
                  {lang === 'en' ? 'Switch to 中文' : 'Switch to English'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
