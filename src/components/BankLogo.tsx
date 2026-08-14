import { Landmark } from 'lucide-react';

export function BankLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-bank shadow-lg shadow-bank-600/30">
          <Landmark className="h-6 w-6 text-white" strokeWidth={2.2} />
        </div>
        <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full gradient-gold ring-2 ring-white" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-extrabold tracking-tight text-bank-800">
          Amhara<span className="text-gold-500"> Bank</span>
        </span>
        <span className="text-[10px] font-medium tracking-widest text-ink-400 uppercase">
          S.C. Ethiopia
        </span>
      </div>
    </div>
  );
}
