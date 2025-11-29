import { WorkoutDay, InfoSection } from './types';

export const WORKOUT_PLAN: WorkoutDay[] = [
  {
    id: 'day1',
    day: 'Day 1',
    title: 'Lower A',
    subtitle: 'Trap-bar block, simplified',
    theme: 'purple',
    colSpan: 'md:col-span-2 lg:col-span-2',
    exercises: [
      {
        name: 'Trap Bar Deadlift',
        setsReps: '1×3 @ RPE 8, then 2-3×3-5 @ -10%',
        weight: '110',
        rest: '2-4 min',
        notes: 'Upright torso; tight brace'
      },
      {
        name: 'DB Reverse Lunge (deficit)',
        setsReps: '3×8-12/leg',
        weight: '20',
        rest: '1-2 min',
        notes: '3-4s eccentric; torso tall'
      },
      {
        name: 'Trap Bar Carry',
        setsReps: '2-3×20-40 m or 3×20-30s',
        weight: '80',
        rest: '1-2 min',
        notes: 'Progress +5-10% load/time when RPE ≤7'
      }
    ],
    extraContent: 'Prehab: Face Pull→ER 2×15 or Scaption 2×12-15 @ RPE 5-6.'
  },
  {
    id: 'day2',
    day: 'Day 2',
    title: 'Upper Push',
    subtitle: 'Shoulder-Friendly',
    theme: 'blue',
    colSpan: 'md:col-span-1 lg:col-span-1',
    exercises: [
      {
        name: 'Landmine Press (1-arm)',
        setsReps: '4×6-10/arm',
        weight: '25',
        rest: '2 min',
        notes: 'Strict, pain-free, scapular plane'
      },
      {
        name: 'EZ-bar Floor Press',
        setsReps: '3×8-12',
        weight: '45',
        rest: '2 min',
        notes: '3s ecc, 1s pause'
      },
      {
        name: 'Weighted Push-up',
        setsReps: '2×10-15',
        weight: '+10',
        rest: '1 min',
        notes: 'Deficit/handles. Full ROM; shoulder packed'
      },
      {
        name: 'Scaption Raise (30-60°)',
        setsReps: '2×12-15',
        weight: '4',
        rest: '—',
        notes: 'Upward-rotation / serratus'
      },
      {
        name: 'Cable/Band Ext. Rotation',
        setsReps: '2×15/arm',
        weight: '3',
        rest: '—',
        notes: 'Elbow at side'
      }
    ]
  },
  {
    id: 'day3',
    day: 'Day 3',
    title: 'Upper Pull',
    subtitle: 'Strength/Volume',
    theme: 'pink',
    colSpan: 'md:col-span-2 lg:col-span-2',
    exercises: [
      {
        name: 'Weighted Pull-up',
        setsReps: '4×3-6',
        weight: '+10',
        rest: '2 min',
        notes: 'Neutral/pronated; strict'
      },
      {
        name: 'Single-Arm Cable Row',
        setsReps: '3×8-12/arm',
        weight: '32',
        rest: '1-2 min',
        notes: 'Full scap reach'
      },
      {
        name: 'Straight-Arm Pulldown',
        setsReps: '3×10-15',
        weight: '23',
        rest: '90s',
        notes: 'Smooth end range; scap depression'
      },
      {
        name: 'Hammer Curl',
        setsReps: '2×8-12',
        weight: '12',
        rest: '1 min',
        notes: 'Neutral grip'
      },
      {
        name: 'Reverse Curl',
        setsReps: '2×10-12',
        weight: '20',
        rest: '60-90s',
        notes: 'Elbow-tendon friendly'
      },
      {
        name: 'Optional Rear Delt Fly',
        setsReps: '2×12',
        weight: '8',
        rest: '1 min',
        notes: 'Thumbs up; scap focus'
      }
    ]
  },
  {
    id: 'recovery',
    day: 'Flex',
    title: 'Recovery',
    subtitle: 'Accessory Work (Any Day)',
    theme: 'purple',
    colSpan: 'md:col-span-1 lg:col-span-1',
    exercises: [
      {
        name: 'Prone/Bent-Over YTWs',
        setsReps: '2×10',
        weight: 'BW',
        rest: '',
        notes: 'Scap control; light'
      },
      {
        name: 'Wall Slide w/ Lift-off',
        setsReps: '2×8-10',
        weight: 'BW',
        rest: '',
        notes: 'Serratus/lower-trap'
      },
      {
        name: 'Zone 2 Cardio',
        setsReps: '1-2x/wk',
        weight: 'Zone 2',
        rest: '',
        notes: '65-75% HRmax, 30-45m'
      }
    ]
  },
  {
    id: 'day4',
    day: 'Day 4',
    title: 'Lower B',
    subtitle: 'Hinge + Quad (Option A)',
    theme: 'green',
    colSpan: 'md:col-span-2 lg:col-span-2',
    exercises: [
      {
        name: 'Trap Bar RDL',
        setsReps: '3-4×6-8',
        weight: '90',
        rest: '2-3 min',
        notes: 'Low handles pref. RPE ~7; hinge'
      },
      {
        name: 'Trap Bar Squat',
        setsReps: '3-4×5-8',
        weight: '75',
        rest: '2 min',
        notes: 'High handles. Upright, quad-friendly'
      },
      {
        name: 'Bulgarian Split Squat',
        setsReps: '2-3×8-12/leg',
        weight: '18',
        rest: '60-90s',
        notes: 'RPE 6-7; knee forward, torso tall'
      }
    ],
    extraContent: 'Quad Volume Target: To reach 10-12 sets, use TB Squat 4 sets and BSS 3 sets on fresh weeks.'
  },
  {
    id: 'day5',
    day: 'Day 5',
    title: 'Shoulder + Arms',
    subtitle: 'Micro-day',
    theme: 'orange',
    colSpan: 'md:col-span-1 lg:col-span-1',
    exercises: [
      {
        name: 'Face Pull → ER',
        setsReps: '3×15-20',
        weight: '15',
        rest: '—',
        notes: 'Cable/band'
      },
      {
        name: 'Straight-Arm Pulldown',
        setsReps: '3×10-12',
        weight: '20',
        rest: '—',
        notes: 'Vertical shoulder ext or single-arm lat'
      },
      {
        name: 'EZ-bar/Cable Curl',
        setsReps: '3×8-12',
        weight: '25',
        rest: '1 min',
        notes: ''
      },
      {
        name: 'Cable/Band Pushdown',
        setsReps: '3×8-12',
        weight: '20',
        rest: '1 min',
        notes: 'Total triceps ~6-9 sets/wk'
      },
      {
        name: 'Trap-3 / Inc. Y-Raise',
        setsReps: '2×12-15',
        weight: '4',
        rest: '—',
        notes: 'Lower-trap/serratus; light & controlled'
      },
      {
        name: 'Side-Lying DB ER',
        setsReps: '2×12-15',
        weight: '3',
        rest: '—',
        notes: 'RPE 5-6; controlled ecc'
      }
    ]
  }
];

export const GUARDRAILS: InfoSection = {
  title: 'Guardrails',
  theme: 'blue',
  content: [
    'Main compounds RPE 7-8 (≈2-3 RIR); accessories RPE 6-7.',
    'Double progression: Top of range for 2 sessions ≤RPE 8 → +2.5-5 kg.',
    'If shoulder symptoms > 3/10, reduce ROM/load/tempo or swap variants.',
    'Rotate pull-up grips weekly (neutral → pronated → rings).'
  ]
};

export const DELOAD: InfoSection = {
  title: 'Deload Protocol',
  theme: 'red',
  content: [
    'Frequency: Every 4th week, or if fatigue/sleep dips.',
    'Compounds: Cut sets ~50%, effort RPE 6-7.',
    'Accessories: Halve sets; keep prehab volume normal.',
    'Carries: Reduce load/time ~30-40%.'
  ]
};