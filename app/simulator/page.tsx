'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Trash2, 
  Download, 
  Upload, 
  Play, 
  Pause, 
  RotateCcw,
  BookOpen,
  Lightbulb,
  Settings,
  ZoomIn,
  ZoomOut,
  Home
} from 'lucide-react';
import Link from 'next/link';
import Canvas from '@/components/Canvas';
import GatePalette from '@/components/GatePalette';
import Toolbar from '@/components/Toolbar';
import InfoPanel from '@/components/InfoPanel';
import TruthTableModal from '@/components/TruthTableModal';
import TutorialOverlay from '@/components/TutorialOverlay';
import { CircuitState, Gate, Wire, GateType } from '@/types/circuit';
import confetti from 'canvas-confetti';
import { EXAMPLE_CIRCUITS, ExampleCircuitId } from '@/lib/exampleCircuits';

export default function SimulatorPage() {
  const [circuitState, setCircuitState] = useState<CircuitState>({
    gates: [],
    wires: [],
    selectedGateId: null,
    isSimulating: true,
    simulationSpeed: 500,
    mode: 'continuous',
    zoom: 1,
    pan: { x: 0, y: 0 },
    theme: 'dark',
    showTutorial: true,
    learnMode: false,
  });

  const [showTruthTable, setShowTruthTable] = useState<GateType | null>(null);
  const [connectingFrom, setConnectingFrom] = useState<{ gateId: string; type: 'input' | 'output'; index: number } | null>(null);

  // Add gate to canvas
  const addGate = useCallback((type: GateType, position: { x: number; y: number }) => {
    const newGate: Gate = {
      id: Math.random().toString(36).substring(2, 11),
      type,
      position,
      inputs: [],
      outputs: [],
      inputValues: Array(type === 'NOT' || type === 'OUTPUT' ? 1 : type === 'INPUT' ? 0 : 2).fill(null),
      outputValue: type === 'INPUT' ? 0 : null,
    };

    setCircuitState(prev => ({
      ...prev,
      gates: [...prev.gates, newGate],
    }));
  }, []);

  // Delete selected gate
  const deleteGate = useCallback((gateId: string) => {
    setCircuitState(prev => ({
      ...prev,
      gates: prev.gates.filter(g => g.id !== gateId),
      wires: prev.wires.filter(w => w.from.gateId !== gateId && w.to.gateId !== gateId),
      selectedGateId: prev.selectedGateId === gateId ? null : prev.selectedGateId,
    }));
  }, []);

  // Clear canvas
  const clearCanvas = useCallback(() => {
    setCircuitState(prev => ({
      ...prev,
      gates: [],
      wires: [],
      selectedGateId: null,
    }));
  }, []);

  // Load example circuit
  const loadExampleCircuit = useCallback((exampleId: string) => {
    const example = EXAMPLE_CIRCUITS[exampleId as ExampleCircuitId];
    if (!example) return;

    // Assign unique IDs to gates and create a mapping from index to ID
    const gateIdMap = new Map<string, string>();
    const gatesWithIds = example.gates.map((gate, index) => {
      const newId = Math.random().toString(36).substring(2, 11);
      gateIdMap.set(index.toString(), newId);
      return {
        ...gate,
        id: newId,
      };
    });

    // Create wires with proper gate IDs mapped from indices
    const wiresWithIds = (example.wires || []).map((wire) => {
      const fromGateId = gateIdMap.get(wire.from.gateId) || wire.from.gateId;
      const toGateId = gateIdMap.get(wire.to.gateId) || wire.to.gateId;
      
      return {
        ...wire,
        id: Math.random().toString(36).substring(2, 11),
        from: { ...wire.from, gateId: fromGateId },
        to: { ...wire.to, gateId: toGateId },
      };
    });

    setCircuitState(prev => ({
      ...prev,
      gates: gatesWithIds,
      wires: wiresWithIds,
      selectedGateId: null,
    }));

    // Show success message
    triggerConfetti();
  }, []);

  // Toggle simulation
  const toggleSimulation = useCallback(() => {
    setCircuitState(prev => ({
      ...prev,
      isSimulating: !prev.isSimulating,
    }));
  }, []);

  // Trigger success confetti
  const triggerConfetti = useCallback(() => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00D9FF', '#FF006E', '#8B5CF6', '#00FF88'],
    });
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' && circuitState.selectedGateId) {
        deleteGate(circuitState.selectedGateId);
      }
      if (e.ctrlKey && e.key === 'z') {
        // TODO: Implement undo
      }
      if (e.ctrlKey && e.key === 'y') {
        // TODO: Implement redo
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [circuitState.selectedGateId, deleteGate]);

  return (
    <div className="h-screen flex flex-col bg-cyber-darker overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="noise-texture absolute inset-0" />

      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-20 glass-dark border-b border-white/10 px-6 py-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-neon-blue hover:text-neon-purple transition-colors"
              >
                <Home className="w-5 h-5" />
                <span className="hidden sm:inline">Home</span>
              </motion.button>
            </Link>
            <div className="h-6 w-px bg-white/20" />
            <h1 className="font-display text-xl font-bold text-gradient">LogSim</h1>
          </div>

          <Toolbar 
            circuitState={circuitState}
            onClear={clearCanvas}
            onToggleSimulation={toggleSimulation}
            onToggleLearnMode={() => setCircuitState(prev => ({ ...prev, learnMode: !prev.learnMode }))}
            onToggleTutorial={() => setCircuitState(prev => ({ ...prev, showTutorial: !prev.showTutorial }))}
            onLoadExample={loadExampleCircuit}
          />
        </div>
      </motion.header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden relative z-10">
        {/* Gate Palette Sidebar */}
        <GatePalette 
          onAddGate={addGate}
          onShowTruthTable={setShowTruthTable}
          learnMode={circuitState.learnMode}
        />

        {/* Canvas */}
        <div className="flex-1 relative">
          <Canvas 
            circuitState={circuitState}
            setCircuitState={setCircuitState}
            connectingFrom={connectingFrom}
            setConnectingFrom={setConnectingFrom}
            onTriggerConfetti={triggerConfetti}
          />
        </div>

        {/* Info Panel */}
        <InfoPanel circuitState={circuitState} />
      </div>

      {/* Truth Table Modal */}
      <AnimatePresence>
        {showTruthTable && (
          <TruthTableModal 
            gateType={showTruthTable}
            onClose={() => setShowTruthTable(null)}
          />
        )}
      </AnimatePresence>

      {/* Tutorial Overlay */}
      <AnimatePresence>
        {circuitState.showTutorial && (
          <TutorialOverlay 
            onClose={() => setCircuitState(prev => ({ ...prev, showTutorial: false }))}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
