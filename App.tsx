import React, { useState, useEffect } from 'react';
import { WORKOUT_PLAN, GUARDRAILS, DELOAD } from './constants';
import BentoCard from './components/BentoCard';
import InfoBlock from './components/InfoBlock';
import { Activity, RotateCcw, Save } from 'lucide-react';
import { WorkoutDay } from './types';

const App: React.FC = () => {
  // Initialize state from localStorage but merge with WORKOUT_PLAN structure
  // This ensures layout updates (order, colSpans) are reflected while keeping user data
  const [plan, setPlan] = useState<WorkoutDay[]>(() => {
    const saved = localStorage.getItem('bento-workout-plan');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return WORKOUT_PLAN.map(defaultDay => {
            // Find the corresponding saved day by ID
            const savedDay = parsed.find(d => d.id === defaultDay.id);
            
            if (savedDay) {
              // Merge exercises to preserve the 'weight' field
              const mergedExercises = defaultDay.exercises.map((ex, index) => {
                const savedEx = savedDay.exercises[index];
                // Simple matching strategy: if names match or index exists, preserve weight
                // Prioritize matching by name if possible, fall back to index
                if (savedEx && savedEx.name === ex.name) {
                  return { ...ex, weight: savedEx.weight };
                } else if (savedEx && index < savedDay.exercises.length) {
                   // Fallback for minor name changes, but cautious
                   // If the structure changed significantly, better to use default
                   return { ...ex, weight: savedEx.weight };
                }
                return ex;
              });
              
              return { ...defaultDay, exercises: mergedExercises };
            }
            return defaultDay;
          });
        }
      } catch (e) {
        console.error("Failed to parse saved plan", e);
      }
    }
    return WORKOUT_PLAN;
  });

  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Persist changes to localStorage whenever the plan updates
  useEffect(() => {
    localStorage.setItem('bento-workout-plan', JSON.stringify(plan));
    setLastSaved(new Date());
  }, [plan]);

  const handleUpdateWeight = (dayId: string, exerciseIndex: number, newWeight: string) => {
    setPlan(prevPlan => prevPlan.map(day => {
      if (day.id !== dayId) return day;
      
      const newExercises = [...day.exercises];
      newExercises[exerciseIndex] = { 
        ...newExercises[exerciseIndex], 
        weight: newWeight 
      };
      
      return { ...day, exercises: newExercises };
    }));
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all weights to the default plan? This cannot be undone.")) {
      setPlan(WORKOUT_PLAN);
      localStorage.removeItem('bento-workout-plan');
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-black p-4 md:p-8 lg:p-12 relative selection:bg-[#FF3000]/20 swiss-noise">

      <main className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <header className="mb-12 md:mb-16 border-b-4 border-black pb-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3 text-[#FF3000] text-xs uppercase tracking-[0.2em] font-bold">
                <Activity className="w-4 h-4" />
                <span>01. Hypertrophy / Strength Block</span>
              </div>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-black uppercase leading-none mb-3">
                Protocol<span className="text-[#FF3000]">.</span>Alpha
              </h1>
              <p className="text-black/60 max-w-md text-sm md:text-base">
                Structured progressive overload. Emphasis on shoulder health and posterior chain dominance.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 items-center">
               <div className="px-4 py-2 border-2 border-black bg-white text-xs uppercase tracking-widest text-black flex items-center gap-2 font-bold">
                  <Save className="w-3 h-3" />
                  {lastSaved ? 'Saved' : 'Ready'}
               </div>
               <div className="px-4 py-2 border-2 border-black bg-[#F2F2F2] text-xs uppercase tracking-widest text-black hidden md:block font-bold">
                  RPE 7-8
               </div>
               <button
                  onClick={handleReset}
                  className="group flex items-center gap-2 px-4 py-2 border-2 border-black bg-black text-white text-xs uppercase tracking-widest font-bold hover:bg-[#FF3000] hover:border-[#FF3000] transition-colors duration-150"
                  title="Reset to Defaults"
               >
                  <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
                  <span>Reset</span>
               </button>
            </div>
          </div>
        </header>

        {/* Bento Grid Layout - Swiss grid with collapsed borders */}
        <div className="mb-0 border-2 border-black">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr">
            {plan.map((day, index) => (
              <BentoCard
                key={day.id}
                data={day}
                onUpdateWeight={handleUpdateWeight}
                index={index + 1}
                isLast={index === plan.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Info Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-black border-t-0">
          <InfoBlock data={GUARDRAILS} icon="shield" prefix="02" />
          <InfoBlock data={DELOAD} icon="refresh" prefix="03" />
        </div>

        <footer className="mt-16 text-center text-black/40 text-xs uppercase tracking-widest pb-8 border-t-4 border-black pt-8">
           Designed for performance — Execute with intent
        </footer>

      </main>
    </div>
  );
};

export default App;