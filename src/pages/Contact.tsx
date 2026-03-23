import { Language } from '../App';
import { motion } from 'motion/react';
import ContactSection from '../components/ContactSection';

export default function Contact({ lang }: { lang: Language }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-24"
    >
      <ContactSection lang={lang} />
    </motion.main>
  );
}
