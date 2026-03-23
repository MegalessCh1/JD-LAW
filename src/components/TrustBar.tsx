import { Language } from '../App';

export default function TrustBar({ lang }: { lang: Language }) {
  const isEn = lang === 'en';
  return (
    <div className="bg-[#05080f] text-slate-400 py-8 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
          <div className="flex items-center gap-4 group">
            <div className="w-1 h-1 rounded-full bg-[#c5a059] group-hover:scale-150 transition-transform"></div>
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-slate-300 group-hover:text-white transition-colors">
              {isEn ? 'Admitted to the State Bar of California' : '加州最高法院注册出庭律师'}
            </span>
          </div>
          <div className="hidden md:block w-[1px] h-4 bg-white/10"></div>
          <div className="flex items-center gap-4 group">
            <div className="w-1 h-1 rounded-full bg-[#c5a059] group-hover:scale-150 transition-transform"></div>
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-slate-300 group-hover:text-white transition-colors">
              {isEn ? 'Exclusive Focus on U.S. Immigration Law' : '三十年专精美国移民与国籍法'}
            </span>
          </div>
          <div className="hidden md:block w-[1px] h-4 bg-white/10"></div>
          <div className="flex items-center gap-4 group">
            <div className="w-1 h-1 rounded-full bg-[#c5a059] group-hover:scale-150 transition-transform"></div>
            <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-slate-300 group-hover:text-white transition-colors">
              {isEn ? 'Federal Court & BIA Litigation' : '联邦法院及移民上诉委员会 (BIA) 诉讼'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
