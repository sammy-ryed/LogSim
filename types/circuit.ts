// Core types for the logic gate simulator

export type GateType = 'AND' | 'OR' | 'NOT' | 'NAND' | 'NOR' | 'XOR' | 'XNOR' | 'INPUT' | 'OUTPUT';

export type LogicValue = 0 | 1 | null; // null for undefined/unconnected

export interface Position {
  x: number;
  y: number;
}

export interface Gate {
  id: string;
  type: GateType;
  position: Position;
  inputs: string[]; // IDs of connected wires
  outputs: string[]; // IDs of connected wires
  inputValues: LogicValue[];
  outputValue: LogicValue;
  label?: string;
  isSelected?: boolean;
}

export interface ConnectionPoint {
  gateId: string;
  type: 'input' | 'output';
  index: number;
  position: Position;
}

export interface Wire {
  id: string;
  from: ConnectionPoint;
  to: ConnectionPoint;
  value: LogicValue;
  isAnimating?: boolean;
}

export interface CircuitState {
  gates: Gate[];
  wires: Wire[];
  selectedGateId: string | null;
  isSimulating: boolean;
  simulationSpeed: number; // ms delay between updates
  mode: 'continuous' | 'step';
  zoom: number;
  pan: Position;
  theme: 'dark' | 'light';
  showTutorial: boolean;
  learnMode: boolean;
}

export interface TruthTableEntry {
  inputs: LogicValue[];
  output: LogicValue;
}

export interface ExampleCircuit {
  id: string;
  name: string;
  description: string;
  gates: Omit<Gate, 'id'>[];
  wires: Omit<Wire, 'id'>[];
  thumbnail?: string;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  targetTruthTable: TruthTableEntry[];
  hints: string[];
}
