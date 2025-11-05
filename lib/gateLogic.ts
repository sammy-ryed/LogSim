import { GateType, LogicValue, TruthTableEntry } from '@/types/circuit';

// Gate logic evaluation functions
export const evaluateGate = (type: GateType, inputs: LogicValue[]): LogicValue => {
  // Return null if any input is null (unconnected)
  if (inputs.some(val => val === null)) return null;

  switch (type) {
    case 'AND':
      return inputs.every(val => val === 1) ? 1 : 0;
    
    case 'OR':
      return inputs.some(val => val === 1) ? 1 : 0;
    
    case 'NOT':
      return inputs[0] === 1 ? 0 : 1;
    
    case 'NAND':
      return inputs.every(val => val === 1) ? 0 : 1;
    
    case 'NOR':
      return inputs.some(val => val === 1) ? 0 : 1;
    
    case 'XOR':
      return inputs.filter(val => val === 1).length % 2 === 1 ? 1 : 0;
    
    case 'XNOR':
      return inputs.filter(val => val === 1).length % 2 === 0 ? 1 : 0;
    
    case 'INPUT':
      return inputs[0] ?? 0;
    
    case 'OUTPUT':
      return inputs[0] ?? null;
    
    default:
      return null;
  }
};

// Get number of inputs for each gate type
export const getGateInputCount = (type: GateType): number => {
  switch (type) {
    case 'NOT':
    case 'OUTPUT':
      return 1;
    case 'INPUT':
      return 0;
    default:
      return 2; // AND, OR, NAND, NOR, XOR, XNOR
  }
};

// Get number of outputs for each gate type
export const getGateOutputCount = (type: GateType): number => {
  return type === 'INPUT' ? 1 : 1;
};

// Generate truth table for a gate type
export const generateTruthTable = (type: GateType): TruthTableEntry[] => {
  const inputCount = getGateInputCount(type);
  const table: TruthTableEntry[] = [];

  if (inputCount === 0) {
    return [
      { inputs: [], output: 0 },
      { inputs: [], output: 1 },
    ];
  }

  const combinations = Math.pow(2, inputCount);
  
  for (let i = 0; i < combinations; i++) {
    const inputs: LogicValue[] = [];
    for (let j = inputCount - 1; j >= 0; j--) {
      inputs.push(((i >> j) & 1) as LogicValue);
    }
    const output = evaluateGate(type, inputs);
    table.push({ inputs, output });
  }

  return table;
};

// Get gate description for learn mode
export const getGateDescription = (type: GateType): { name: string; description: string; symbol: string } => {
  const descriptions = {
    AND: {
      name: 'AND Gate',
      description: 'Outputs 1 only when ALL inputs are 1. Used for conditions requiring multiple true statements.',
      symbol: '&',
    },
    OR: {
      name: 'OR Gate',
      description: 'Outputs 1 when AT LEAST ONE input is 1. Used for conditions where any option is valid.',
      symbol: '≥1',
    },
    NOT: {
      name: 'NOT Gate (Inverter)',
      description: 'Inverts the input. Outputs 1 when input is 0, and vice versa.',
      symbol: '¬',
    },
    NAND: {
      name: 'NAND Gate',
      description: 'Opposite of AND. Outputs 0 only when ALL inputs are 1. Universal gate - can create any logic.',
      symbol: '⊼',
    },
    NOR: {
      name: 'NOR Gate',
      description: 'Opposite of OR. Outputs 1 only when ALL inputs are 0. Also a universal gate.',
      symbol: '⊽',
    },
    XOR: {
      name: 'XOR Gate (Exclusive OR)',
      description: 'Outputs 1 when inputs are DIFFERENT. Perfect for detecting changes or odd parity.',
      symbol: '⊕',
    },
    XNOR: {
      name: 'XNOR Gate (Equivalence)',
      description: 'Outputs 1 when inputs are SAME. Used for equality checking.',
      symbol: '⊙',
    },
    INPUT: {
      name: 'Input Switch',
      description: 'Toggle between 0 and 1 to provide input signals to your circuit.',
      symbol: 'IN',
    },
    OUTPUT: {
      name: 'Output LED',
      description: 'Displays the result of your circuit logic. Lights up when receiving 1.',
      symbol: 'OUT',
    },
  };

  return descriptions[type];
};

// Color scheme for different signal values
export const getSignalColor = (value: LogicValue, theme: 'dark' | 'light' = 'dark'): string => {
  if (value === null) return theme === 'dark' ? '#374151' : '#D1D5DB';
  return value === 1 
    ? theme === 'dark' ? '#00FF88' : '#10B981'
    : theme === 'dark' ? '#FF006E' : '#EF4444';
};

// Get glow effect for active gates
export const getGateGlow = (value: LogicValue): string => {
  if (value === 1) {
    return '0 0 20px rgba(0, 255, 136, 0.6), 0 0 40px rgba(0, 255, 136, 0.3)';
  }
  return 'none';
};
