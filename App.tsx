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
    <div className="min-h-screen w-full bg-[#050505] text-[#e5e5e5] p-4 md:p-8 lg:p-12 relative selection:bg-fuchsia-500/30">
      
      {/* Background Ambience */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <main className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <header className="mb-12 md:mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 text-fuchsia-400 font-mono text-xs uppercase tracking-[0.2em]">
              <Activity className="w-4 h-4" />
              <span>Hypertrophy / Strength Block</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50 mb-2">
              Protocol <span className="text-white/20 italic">Alpha</span>
            </h1>
            <p className="text-white/40 max-w-md text-sm md:text-base font-light">
              Structured progressive overload. Emphasis on shoulder health and posterior chain dominance.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
             <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-mono text-white/60 flex items-center gap-2">
                <Save className="w-3 h-3 opacity-50" />
                {lastSaved ? 'Auto-saved' : 'Ready'}
             </div>
             <div className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs font-mono text-white/60 hidden md:block">
                RPE 7-8 Target
             </div>
             <button 
                onClick={handleReset}
                className="group flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-white/40 hover:text-white hover:bg-white/10 transition-colors"
                title="Reset to Defaults"
             >
                <RotateCcw className="w-4 h-4 group-hover:-rotate-180 transition-transform duration-500" />
                <span className="text-xs font-mono">Reset</span>
             </button>
          </div>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr mb-6">
          {plan.map((day) => (
            <BentoCard 
              key={day.id} 
              data={day} 
              onUpdateWeight={handleUpdateWeight}
            />
          ))}
        </div>

        {/* Info Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InfoBlock data={GUARDRAILS} icon="shield" />
          <InfoBlock data={DELOAD} icon="refresh" />
        </div>

        <footer className="mt-16 text-center text-white/20 text-xs font-mono uppercase tracking-widest pb-8">
           Designed for performance • Execute with intent
        </footer>

      </main>
    </div>
  );
};

export default App;