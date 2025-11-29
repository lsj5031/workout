import React from 'react';
import { WorkoutDay } from '../types';
import { Info, Clock, Dumbbell, ClipboardList, Edit3 } from 'lucide-react';

interface BentoCardProps {
  data: WorkoutDay;
  onUpdateWeight: (dayId: string, exerciseIndex: number, newWeight: string) => void;
}

const themeStyles = {
  purple: 'from-violet-500/20 via-fuchsia-500/10 to-violet-900/5 border-violet-500/30 hover:border-violet-400/50',
  blue: 'from-cyan-500/20 via-blue-500/10 to-blue-900/5 border-cyan-500/30 hover:border-cyan-400/50',
  pink: 'from-pink-500/20 via-rose-500/10 to-pink-900/5 border-pink-500/30 hover:border-pink-400/50',
  green: 'from-emerald-500/20 via-teal-500/10 to-emerald-900/5 border-emerald-500/30 hover:border-emerald-400/50',
  orange: 'from-orange-500/20 via-amber-500/10 to-orange-900/5 border-orange-500/30 hover:border-orange-400/50',
};

const badgeStyles = {
  purple: 'bg-violet-500/20 text-violet-200 border-violet-500/30',
  blue: 'bg-cyan-500/20 text-cyan-200 border-cyan-500/30',
  pink: 'bg-pink-500/20 text-pink-200 border-pink-500/30',
  green: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30',
  orange: 'bg-orange-500/20 text-orange-200 border-orange-500/30',
};

const BentoCard: React.FC<BentoCardProps> = ({ data, onUpdateWeight }) => {
  return (
    <div 
      className={`
        relative group overflow-hidden rounded-[2.5rem] border backdrop-blur-xl
        bg-gradient-to-br transition-all duration-500 ease-out
        ${themeStyles[data.theme]} ${data.colSpan || 'col-span-1'}
        hover:shadow-2xl hover:shadow-${data.theme}-500/10 hover:-translate-y-1
      `}
    >
      {/* Abstract Noise Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

      <div className="relative p-6 md:p-8 h-full flex flex-col">
        
        {/* Header */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <span className={`
              inline-block px-3 py-1 rounded-full text-xs font-mono tracking-widest uppercase mb-2 border
              ${badgeStyles[data.theme]}
            `}>
              {data.day}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight leading-none mb-1">
              {data.title}
            </h2>
            {data.subtitle && (
              <p className="text-white/60 font-light text-sm md:text-base">{data.subtitle}</p>
            )}
          </div>
          <div className={`p-2 rounded-full bg-white/5 border border-white/10 text-white/40 group-hover:text-white/80 transition-colors`}>
            <Dumbbell className="w-6 h-6" />
          </div>
        </div>

        {/* Exercises Table-like Grid */}
        <div className="flex-grow space-y-4">
          <div className="hidden md:grid grid-cols-12 gap-4 text-[10px] uppercase tracking-widest text-white/30 font-mono mb-2 border-b border-white/5 pb-2">
            <div className="col-span-4 pl-1">Exercise</div>
            <div className="col-span-3">Sets x Reps</div>
            <div className="col-span-2 text-center">Wt (kg)</div>
            {/* Switched to left align to avoid cropping/crowding on the curved edge */}
            <div className="col-span-3 pl-2">Notes</div>
          </div>

          {data.exercises.map((ex, idx) => (
            <div key={idx} className="group/row md:grid md:grid-cols-12 md:gap-4 items-center text-sm border-b border-white/5 pb-3 last:border-0 hover:bg-white/5 transition-colors rounded-lg p-3 md:p-0 md:hover:bg-transparent">
              {/* Mobile View Label */}
              <div className="md:col-span-4 font-medium text-white/90 flex items-center gap-2 mb-2 md:mb-0 md:pl-1">
                <span className="md:hidden w-1.5 h-1.5 rounded-full bg-white/40"></span>
                {ex.name}
              </div>
              
              <div className="md:col-span-3 flex items-center gap-1 text-white/70 font-mono text-xs md:text-sm mb-2 md:mb-0">
                <ClipboardList className="w-3 h-3 md:hidden opacity-50" />
                <span className="leading-tight">{ex.setsReps}</span>
              </div>
              
              <div className="md:col-span-2 flex items-center justify-start md:justify-center mb-2 md:mb-0">
                <div className="relative w-full max-w-[100px] group/input">
                  <input
                    type="text"
                    value={ex.weight}
                    onChange={(e) => onUpdateWeight(data.id, idx, e.target.value)}
                    className={`
                      w-full bg-white/5 border border-white/10 rounded-md px-2 py-1.5
                      text-xs md:text-sm font-mono text-center
                      focus:outline-none focus:border-white/40 focus:bg-white/10 focus:text-white
                      hover:border-white/20
                      transition-all placeholder-white/20
                      ${ex.weight.includes('top') ? 'text-amber-200/90' : 'text-white/90'}
                    `}
                  />
                  {/* Subtle edit icon on hover */}
                  <Edit3 className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/20 opacity-0 group-hover/input:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </div>

              <div className="md:col-span-3 text-xs text-white/40 leading-tight md:pl-2 md:pr-4">
                {ex.rest !== '—' && <span className="inline-block md:hidden mr-2 text-white/20"><Clock className="w-3 h-3 inline"/> {ex.rest}</span>}
                {ex.notes}
                {ex.rest !== '—' && <div className="hidden md:block mt-1 text-[10px] font-mono opacity-50 text-white/30">{ex.rest} rest</div>}
              </div>
            </div>
          ))}
        </div>

        {/* Footer / Extra Content */}
        {data.extraContent && (
          <div className="mt-6 pt-4 border-t border-white/10 flex items-start gap-3">
            <Info className="w-4 h-4 text-white/40 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-white/50 leading-relaxed italic">
              {data.extraContent}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BentoCard;