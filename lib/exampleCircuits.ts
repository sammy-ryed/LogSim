import { Gate, Wire, ExampleCircuit } from '@/types/circuit';

// Helper to generate unique IDs
const generateId = () => Math.random().toString(36).substring(2, 11);

// Half Adder Circuit
// Gates: [0: A, 1: B, 2: XOR, 3: AND, 4: Sum Out, 5: Carry Out]
// Logic: Sum = A XOR B, Carry = A AND B
export const halfAdder: ExampleCircuit = {
  id: 'half-adder',
  name: 'Half Adder',
  description: 'Adds two 1-bit numbers, producing Sum and Carry outputs',
  gates: [
    { type: 'INPUT', position: { x: 100, y: 150 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'A' },
    { type: 'INPUT', position: { x: 100, y: 250 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'B' },
    { type: 'XOR', position: { x: 300, y: 200 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'AND', position: { x: 300, y: 300 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'OUTPUT', position: { x: 500, y: 200 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'Sum' },
    { type: 'OUTPUT', position: { x: 500, y: 300 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'Carry' },
  ],
  wires: [
    // A(0) -> XOR(2) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '2', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> XOR(2) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '2', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // A(0) -> AND(3) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> AND(3) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // XOR(2) -> Sum(4)
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // AND(3) -> Carry(5)
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
  ],
};

// Full Adder Circuit
// Gates: [0: A, 1: B, 2: Cin, 3: XOR1, 4: XOR2, 5: AND1, 6: AND2, 7: OR, 8: Sum Out, 9: Cout Out]
// Logic: Sum = (A XOR B) XOR Cin, Cout = (A AND B) OR ((A XOR B) AND Cin)
export const fullAdder: ExampleCircuit = {
  id: 'full-adder',
  name: 'Full Adder',
  description: 'Adds three 1-bit numbers (A, B, Carry-in), producing Sum and Carry-out',
  gates: [
    { type: 'INPUT', position: { x: 80, y: 120 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'A' },
    { type: 'INPUT', position: { x: 80, y: 200 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'B' },
    { type: 'INPUT', position: { x: 80, y: 280 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'Cin' },
    { type: 'XOR', position: { x: 250, y: 160 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'XOR1' },
    { type: 'XOR', position: { x: 400, y: 180 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'XOR2' },
    { type: 'AND', position: { x: 250, y: 260 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'AND1' },
    { type: 'AND', position: { x: 400, y: 280 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'AND2' },
    { type: 'OR', position: { x: 550, y: 270 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'OUTPUT', position: { x: 700, y: 180 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'Sum' },
    { type: 'OUTPUT', position: { x: 700, y: 270 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'Cout' },
  ],
  wires: [
    // A(0) -> XOR1(3) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> XOR1(3) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // XOR1(3) -> XOR2(4) input 0
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // Cin(2) -> XOR2(4) input 1
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // A(0) -> AND1(5) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> AND1(5) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // XOR1(3) -> AND2(6) input 0
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // Cin(2) -> AND2(6) input 1
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // AND1(5) -> OR(7) input 0
    { from: { gateId: '5', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '7', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // AND2(6) -> OR(7) input 1
    { from: { gateId: '6', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '7', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // XOR2(4) -> Sum(8)
    { from: { gateId: '4', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '8', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // OR(7) -> Cout(9)
    { from: { gateId: '7', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '9', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
  ],
};

// 2-to-1 Multiplexer
// Gates: [0: I0, 1: I1, 2: S, 3: NOT, 4: AND (I0 & ~S), 5: AND (I1 & S), 6: OR, 7: Out]
// Logic: Out = (I0 AND NOT(S)) OR (I1 AND S)
export const mux2to1: ExampleCircuit = {
  id: 'mux-2to1',
  name: '2-to-1 Multiplexer',
  description: 'Selects one of two inputs based on a select signal',
  gates: [
    { type: 'INPUT', position: { x: 100, y: 120 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'I0' },
    { type: 'INPUT', position: { x: 100, y: 200 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'I1' },
    { type: 'INPUT', position: { x: 100, y: 280 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'S' },
    { type: 'NOT', position: { x: 250, y: 280 }, inputs: [], outputs: [], inputValues: [null], outputValue: null },
    { type: 'AND', position: { x: 400, y: 150 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'AND', position: { x: 400, y: 250 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'OR', position: { x: 550, y: 200 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'OUTPUT', position: { x: 700, y: 200 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'Out' },
  ],
  wires: [
    // S(2) -> NOT(3)
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // I0(0) -> AND(4) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // NOT(3) -> AND(4) input 1
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // I1(1) -> AND(5) input 0
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // S(2) -> AND(5) input 1
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // AND(4) -> OR(6) input 0
    { from: { gateId: '4', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // AND(5) -> OR(6) input 1
    { from: { gateId: '5', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // OR(6) -> Out(7)
    { from: { gateId: '6', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '7', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
  ],
};

// Basic 1-bit ALU (Simplified - shows AND, OR, XOR operations)
// Gates: [0: A, 1: B, 2: AND, 3: OR, 4: XOR, 5: AND Out, 6: OR Out, 7: XOR Out]
export const basicALU: ExampleCircuit = {
  id: 'basic-alu',
  name: 'Basic 1-bit ALU',
  description: 'Shows AND, OR, and XOR operations on two inputs',
  gates: [
    { type: 'INPUT', position: { x: 80, y: 100 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'A' },
    { type: 'INPUT', position: { x: 80, y: 180 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'B' },
    { type: 'AND', position: { x: 250, y: 120 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'OR', position: { x: 250, y: 200 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'XOR', position: { x: 250, y: 280 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null },
    { type: 'OUTPUT', position: { x: 450, y: 120 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'AND' },
    { type: 'OUTPUT', position: { x: 450, y: 200 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'OR' },
    { type: 'OUTPUT', position: { x: 450, y: 280 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'XOR' },
  ],
  wires: [
    // A(0) -> AND(2) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '2', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> AND(2) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '2', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // A(0) -> OR(3) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> OR(3) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '3', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // A(0) -> XOR(4) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B(1) -> XOR(4) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // AND(2) -> AND Out(5)
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // OR(3) -> OR Out(6)
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // XOR(4) -> XOR Out(7)
    { from: { gateId: '4', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '7', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
  ],
};

// 2-bit Ripple Carry Adder (Simplified from 4-bit for clarity)
// Uses two Half Adders to demonstrate ripple carry concept
export const rippleCarryAdder4bit: ExampleCircuit = {
  id: '4bit-adder',
  name: '2-bit Ripple Carry Adder',
  description: 'Adds two 2-bit binary numbers using cascaded half adders',
  gates: [
    // Bit 0 inputs
    { type: 'INPUT', position: { x: 60, y: 100 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'A0' },
    { type: 'INPUT', position: { x: 60, y: 180 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'B0' },
    // Bit 1 inputs
    { type: 'INPUT', position: { x: 60, y: 300 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'A1' },
    { type: 'INPUT', position: { x: 60, y: 380 }, inputs: [], outputs: [], inputValues: [], outputValue: 0, label: 'B1' },
    
    // Bit 0 adder (gates 4-6)
    { type: 'XOR', position: { x: 250, y: 140 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'XOR0' },
    { type: 'AND', position: { x: 250, y: 220 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'C0' },
    
    // Bit 1 adder (gates 6-9)
    { type: 'XOR', position: { x: 450, y: 340 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'XOR1a' },
    { type: 'XOR', position: { x: 600, y: 360 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'XOR1b' },
    { type: 'AND', position: { x: 450, y: 440 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'C1a' },
    { type: 'AND', position: { x: 600, y: 460 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'C1b' },
    { type: 'OR', position: { x: 750, y: 450 }, inputs: [], outputs: [], inputValues: [null, null], outputValue: null, label: 'Cout' },
    
    // Sum outputs
    { type: 'OUTPUT', position: { x: 450, y: 140 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'S0' },
    { type: 'OUTPUT', position: { x: 800, y: 360 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'S1' },
    { type: 'OUTPUT', position: { x: 900, y: 450 }, inputs: [], outputs: [], inputValues: [null], outputValue: null, label: 'Cout' },
  ],
  wires: [
    // Bit 0: A0(0) -> XOR0(4) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B0(1) -> XOR0(4) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '4', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // A0(0) -> AND-C0(5) input 0
    { from: { gateId: '0', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B0(1) -> AND-C0(5) input 1
    { from: { gateId: '1', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '5', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // XOR0(4) -> S0 Output(11)
    { from: { gateId: '4', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '11', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    
    // Bit 1: A1(2) -> XOR1a(6) input 0
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B1(3) -> XOR1a(6) input 1
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '6', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    // XOR1a(6) -> XOR1b(7) input 0
    { from: { gateId: '6', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '7', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // C0(5) -> XOR1b(7) input 1
    { from: { gateId: '5', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '7', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    
    // A1(2) -> AND-C1a(8) input 0
    { from: { gateId: '2', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '8', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // B1(3) -> AND-C1a(8) input 1
    { from: { gateId: '3', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '8', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    
    // XOR1a(6) -> AND-C1b(9) input 0
    { from: { gateId: '6', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '9', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // C0(5) -> AND-C1b(9) input 1
    { from: { gateId: '5', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '9', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    
    // C1a(8) -> OR-Cout(10) input 0
    { from: { gateId: '8', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '10', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // C1b(9) -> OR-Cout(10) input 1
    { from: { gateId: '9', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '10', type: 'input', index: 1, position: { x: 0, y: 0 } }, value: null },
    
    // XOR1b(7) -> S1 Output(12)
    { from: { gateId: '7', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '12', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
    // OR-Cout(10) -> Cout Output(13)
    { from: { gateId: '10', type: 'output', index: 0, position: { x: 0, y: 0 } }, to: { gateId: '13', type: 'input', index: 0, position: { x: 0, y: 0 } }, value: null },
  ],
};

export const exampleCircuits: ExampleCircuit[] = [
  halfAdder,
  fullAdder,
  mux2to1,
  basicALU,
  rippleCarryAdder4bit,
];

export type ExampleCircuitId = 'half-adder' | 'full-adder' | 'mux-2to1' | 'basic-alu' | '4bit-adder';

export const EXAMPLE_CIRCUITS: Record<ExampleCircuitId, ExampleCircuit> = {
  'half-adder': halfAdder,
  'full-adder': fullAdder,
  'mux-2to1': mux2to1,
  'basic-alu': basicALU,
  '4bit-adder': rippleCarryAdder4bit,
};

// Get example circuit by ID
export const getExampleCircuit = (id: string): ExampleCircuit | undefined => {
  return exampleCircuits.find(circuit => circuit.id === id);
};
