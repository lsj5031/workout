import React from 'react';
import { InfoSection } from '../types';
import { ShieldAlert, RefreshCcw } from 'lucide-react';

interface InfoBlockProps {
  data: InfoSection;
  icon?: 'shield' | 'refresh';
}

const InfoBlock: React.FC<InfoBlockProps> = ({ data, icon }) => {
  const isRed = data.theme === 'red';
  
  return (
    <div className={`
      relative overflow-hidden rounded-[2rem] border p-6 md:p-8 backdrop-blur-md
      transition-all duration-300
      ${isRed 
        ? 'bg-gradient-to-br from-rose-900/20 to-black border-rose-500/20 hover:border-rose-500/40' 
        : 'bg-gradient-to-br from-blue-900/20 to-black border-blue-500/20 hover:border-blue-500/40'}
    `}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-full border ${isRed ? 'bg-rose-500/10 border-rose-500/20 text-rose-400' : 'bg-blue-500/10 border-blue-500/20 text-blue-400'}`}>
          {icon === 'shield' ? <ShieldAlert className="w-5 h-5" /> : <RefreshCcw className="w-5 h-5" />}
        </div>
        <h3 className={`text-xl font-bold tracking-tight ${isRed ? 'text-rose-100' : 'text-blue-100'}`}>
          {data.title}
        </h3>
      </div>
      
      <ul className="space-y-2">
        {data.content.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm text-white/60 leading-relaxed">
            <span className={`mt-1.5 w-1 h-1 rounded-full flex-shrink-0 ${isRed ? 'bg-rose-500' : 'bg-blue-500'}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InfoBlock;