import React, { useCallback } from 'react';
import { WorkoutDay } from '../types';
import { Edit3 } from 'lucide-react';

interface BentoCardProps {
  data: WorkoutDay;
  onUpdateWeight: (dayId: string, exerciseIndex: number, newWeight: string) => void;
  index: number;
  isLast?: boolean;
}

const BentoCard = React.memo<BentoCardProps>(({ data, onUpdateWeight, index, isLast }) => {
  const handleWeightChange = useCallback((exerciseIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    onUpdateWeight(data.id, exerciseIndex, e.target.value);
  }, [data.id, onUpdateWeight]);

  return (
    <div className={`border-b-2 border-r-2 border-black bg-white ${data.colSpan || 'col-span-1'} ${isLast ? 'border-b-0' : ''}`}>
      <div className="p-6 md:p-8 h-full flex flex-col min-h-[380px]">

        {/* Header */}
        <div className="flex justify-between items-start mb-6 border-b-4 border-black pb-4">
          <div>
            <span className="inline-block text-[#FF3000] text-xs font-black tracking-[0.15em] uppercase mb-1">
              {String(index).padStart(2, '0')}. {data.day}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-black uppercase tracking-tight leading-none">
              {data.title}
            </h2>
            {data.subtitle && (
              <p className="text-black/60 text-xs mt-1 uppercase tracking-wide font-medium">{data.subtitle}</p>
            )}
          </div>
        </div>

        {/* Exercises Table */}
        <div className="flex-grow space-y-0">
          <div className="hidden md:grid grid-cols-12 gap-4 text-[10px] uppercase tracking-widest text-black/50 font-bold mb-3 border-b-2 border-black/20 pb-2">
            <div className="col-span-4">Exercise</div>
            <div className="col-span-3">Sets x Reps</div>
            <div className="col-span-2 text-center">Weight</div>
            <div className="col-span-3">Notes</div>
          </div>

          {data.exercises.map((ex, idx) => (
            <div key={idx} className="md:grid md:grid-cols-12 md:gap-4 items-center text-sm border-b border-black/10 py-2.5 last:border-0 hover:bg-black/[0.03] transition-colors duration-100">
              <div className="md:col-span-4 font-semibold text-black mb-0.5 md:mb-0 text-sm">
                {ex.name}
              </div>

              <div className="md:col-span-3 text-black/70 text-xs md:text-sm mb-0.5 md:mb-0">
                {ex.setsReps}
              </div>

              <div className="md:col-span-2 flex items-center mb-0.5 md:mb-0">
                <div className="relative w-full max-w-[70px] group">
                  <input
                    type="text"
                    value={ex.weight}
                    onChange={(e) => handleWeightChange(idx, e)}
                    className="w-full bg-white border-2 border-black px-2 py-1 text-xs font-bold text-center focus:outline-none focus:border-[#FF3000] hover:bg-black/5 transition-colors duration-100"
                  />
                  <Edit3 className="absolute right-1 top-1/2 -translate-y-1/2 w-3 h-3 text-black/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                </div>
              </div>

              <div className="md:col-span-3 text-xs text-black/50 leading-relaxed">
                {ex.notes}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        {data.extraContent && (
          <div className="mt-4 pt-3 border-t-2 border-black flex items-start gap-2">
            <span className="text-[#FF3000] text-xs font-black">+</span>
            <p className="text-xs text-black/70 font-medium">
              {data.extraContent}
            </p>
          </div>
        )}
      </div>
    </div>
  );
});

BentoCard.displayName = 'BentoCard';

export default BentoCard;