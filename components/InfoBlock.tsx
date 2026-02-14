import React from 'react';
import { InfoSection } from '../types';

interface InfoBlockProps {
  data: InfoSection;
  icon?: 'shield' | 'refresh';
  prefix: string;
}

const InfoBlock = React.memo<InfoBlockProps>(({ data, prefix }) => {
  return (
    <div className="border-r-2 border-black bg-[#F2F2F2] last:border-r-0">
      <div className="p-6 md:p-8">
        <div className="mb-4 border-b-4 border-black pb-3">
          <span className="text-[#FF3000] text-xs font-black tracking-[0.15em] uppercase">
            {prefix}. {data.title}
          </span>
        </div>

        <ul className="space-y-2.5">
          {data.content.map((item, idx) => (
            <li key={idx} className="flex items-start gap-3 text-sm text-black leading-relaxed">
              <span className="mt-2 w-1.5 h-1.5 bg-black flex-shrink-0" />
              <span className="text-black/80">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
});

InfoBlock.displayName = 'InfoBlock';

export default InfoBlock;