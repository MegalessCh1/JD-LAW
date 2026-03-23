import { Language } from '../App';
import { motion } from 'motion/react';
import CasesSection from '../components/CasesSection';

export default function Cases({ lang }: { lang: Language }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24"
    >
      <CasesSection lang={lang} />
    </motion.main>
  );
}
