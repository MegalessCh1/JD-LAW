import { Language } from '../App';
import { motion } from 'motion/react';
import ServicesSection from '../components/ServicesSection';

export default function PracticeAreas({ lang }: { lang: Language }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <ServicesSection lang={lang} />
    </motion.main>
  );
}
