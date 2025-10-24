export const problemsDatabase = {
  'engine-light': {
    id: 'engine-light',
    title: 'Engine Light On',
    icon: '💡',
    category: 'Engine Issues',
    description: 'Possible causes for your engine light illuminating.',
    causes: [
      {
        id: 1,
        name: 'Loose Gas Cap',
        difficulty: 'Easy',
        estimatedCost: '$0-5',
        steps: [
          'Check if gas cap is securely tightened.',
          'Remove the cap and inspect the seal for damage.',
          'Replace cap and ensure it clicks several times.',
          'Drive for a few cycles (20-30 miles) to see if light resets.',
          'If not, proceed to next diagnosis.'
        ]
      },
      {
        id: 2,
        name: 'Faulty Oxygen Sensor',
        difficulty: 'Moderate',
        estimatedCost: '$150-300',
        steps: [
          'Use an OBD-II scanner to confirm error code.',
          'Locate the oxygen sensor (usually in exhaust pipe).',
          'Allow engine to cool completely before working.',
          'Disconnect the sensor electrical connector.',
          'Use an oxygen sensor socket to remove the old sensor.',
          'Install new sensor with anti-seize compound.',
          'Clear error codes and test drive.'
        ]
      },
      {
        id: 3,
        name: 'Bad Catalytic Converter',
        difficulty: 'Hard',
        estimatedCost: '$400-2500',
        steps: [
          'Confirm diagnosis with OBD-II scanner (P0420/P0430 codes).',
          'Check for physical damage or rattling sounds.',
          'Inspect exhaust system for leaks.',
          'Professional replacement recommended.',
          'May require welding or bolt-on replacement.',
          'Ensure all mounting hardware is secure.',
          'Clear codes and perform emissions test.'
        ]
      },
      {
        id: 4,
        name: 'Misfiring Spark Plug',
        difficulty: 'Moderate',
        estimatedCost: '$50-200',
        steps: [
          'Identify which cylinder is misfiring using scanner.',
          'Allow engine to cool down.',
          'Remove spark plug wire or ignition coil.',
          'Use spark plug socket to remove the plug.',
          'Inspect plug for damage, carbon buildup, or oil.',
          'Check gap specification for your vehicle.',
          'Install new spark plug with correct gap.',
          'Reconnect ignition components and test.'
        ]
      }
    ]
  },
  'squeaky-brakes': {
    id: 'squeaky-brakes',
    title: 'Squeaky Brakes',
    icon: '🔊',
    category: 'Brake Noise',
    description: 'Common causes of brake squealing and how to fix them.',
    causes: [
      {
        id: 1,
        name: 'Worn Brake Pads',
        difficulty: 'Moderate',
        estimatedCost: '$100-300',
        steps: [
          'Safely jack up vehicle and remove wheel.',
          'Inspect brake pad thickness (should be > 3mm).',
          'Check for wear indicators making contact.',
          'Remove caliper bolts and lift caliper off rotor.',
          'Remove old brake pads.',
          'Compress caliper piston using C-clamp.',
          'Install new brake pads with proper hardware.',
          'Reinstall caliper and pump brakes before driving.'
        ]
      },
      {
        id: 2,
        name: 'Glazed Brake Rotors',
        difficulty: 'Moderate',
        estimatedCost: '$50-150',
        steps: [
          'Remove wheel to access brake rotor.',
          'Inspect rotor surface for glossy appearance.',
          'Check for grooves, scoring, or warping.',
          'Measure rotor thickness against specifications.',
          'Have rotors resurfaced at machine shop if within spec.',
          'Replace rotors if below minimum thickness.',
          'Clean new/resurfaced rotors with brake cleaner.',
          'Bed in new brakes with proper break-in procedure.'
        ]
      },
      {
        id: 3,
        name: 'Missing Brake Hardware',
        difficulty: 'Easy',
        estimatedCost: '$10-30',
        steps: [
          'Inspect brake assembly for missing shims or clips.',
          'Remove brake pads to check backing plates.',
          'Clean all brake hardware with brake cleaner.',
          'Apply brake lubricant to appropriate contact points.',
          'Install new anti-rattle clips and shims.',
          'Ensure all components are properly seated.',
          'Test brakes at low speed first.'
        ]
      }
    ]
  },
  'battery-issues': {
    id: 'battery-issues',
    title: 'Battery Issues',
    icon: '🔋',
    category: 'Electrical Faults',
    description: 'Troubleshooting car battery and charging problems.',
    causes: [
      {
        id: 1,
        name: 'Dead Battery',
        difficulty: 'Easy',
        estimatedCost: '$100-200',
        steps: [
          'Test battery voltage with multimeter (should be 12.6V).',
          'Check battery age (typically last 3-5 years).',
          'Inspect terminals for corrosion.',
          'Clean terminals with wire brush and baking soda solution.',
          'Try jump starting the vehicle.',
          'If won\'t hold charge, replace battery.',
          'Ensure proper battery size for your vehicle.'
        ]
      },
      {
        id: 2,
        name: 'Corroded Terminals',
        difficulty: 'Easy',
        estimatedCost: '$5-20',
        steps: [
          'Disconnect negative terminal first, then positive.',
          'Mix baking soda with water to create cleaning solution.',
          'Pour solution over corroded terminals.',
          'Scrub with wire brush until clean.',
          'Rinse with clean water and dry thoroughly.',
          'Apply terminal protection spray or grease.',
          'Reconnect positive first, then negative.',
          'Ensure tight, secure connections.'
        ]
      },
      {
        id: 3,
        name: 'Faulty Alternator',
        difficulty: 'Hard',
        estimatedCost: '$300-800',
        steps: [
          'Test charging system voltage (should be 13.5-14.5V running).',
          'Check for loose or broken alternator belt.',
          'Listen for grinding or whining from alternator.',
          'Inspect electrical connections to alternator.',
          'Test alternator output with multimeter.',
          'Professional diagnosis and replacement recommended.',
          'Ensure new alternator matches specifications.',
          'Test battery charging after replacement.'
        ]
      }
    ]
  },
  'fluid-leaks': {
    id: 'fluid-leaks',
    title: 'Fluid Leaks',
    icon: '💧',
    category: 'Fluid Leaks',
    description: 'Identifying and fixing common fluid leaks.',
    causes: [
      {
        id: 1,
        name: 'Oil Leak',
        difficulty: 'Varies',
        estimatedCost: '$50-500',
        steps: [
          'Check oil level and add if low.',
          'Identify leak location (valve cover, oil pan, etc.).',
          'Clean area thoroughly to pinpoint exact source.',
          'Inspect gaskets and seals for damage.',
          'For minor leaks, try stop-leak additive.',
          'Replace faulty gaskets or seals as needed.',
          'Monitor oil level regularly after repair.'
        ]
      }
    ]
  }
};

export const problemCategories = [
  {
    id: 'engine',
    name: 'Engine Issues',
    icon: '⚙️',
    problems: ['engine-light', 'rough-idle', 'overheating']
  },
  {
    id: 'brakes',
    name: 'Brake Noise',
    icon: '🛑',
    problems: ['squeaky-brakes', 'grinding-brakes', 'soft-pedal']
  },
  {
    id: 'suspension',
    name: 'Suspension Clunks',
    icon: '🔩',
    problems: ['clunking-noise', 'bouncy-ride', 'steering-issues']
  },
  {
    id: 'electrical',
    name: 'Electrical Faults',
    icon: '⚡',
    problems: ['battery-issues', 'starting-problems', 'lights-issues']
  },
  {
    id: 'fluids',
    name: 'Fluid Leaks',
    icon: '💧',
    problems: ['fluid-leaks', 'coolant-leak', 'transmission-leak']
  },
  {
    id: 'dashboard',
    name: 'Dashboard Warning Lights',
    icon: '⚠️',
    problems: ['engine-light', 'abs-light', 'airbag-light']
  }
];
