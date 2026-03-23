import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Services from '../components/Services';
import { Language } from '../App';
import { motion } from 'motion/react';

export default function Home({ lang }: { lang: Language }) {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Hero lang={lang} />
      <TrustBar lang={lang} />
      <Services lang={lang} />
    </motion.main>
  );
}
