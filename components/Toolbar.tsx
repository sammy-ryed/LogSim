'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Trash2, 
  Download, 
  Upload, 
  Play, 
  Pause, 
  RotateCcw,
  BookOpen,
  Lightbulb,
  Settings,
  Zap,
  ChevronDown
} from 'lucide-react';
import { CircuitState } from '@/types/circuit';

interface ToolbarProps {
  circuitState: CircuitState;
  onClear: () => void;
  onToggleSimulation: () => void;
  onToggleLearnMode: () => void;
  onToggleTutorial: () => void;
  onLoadExample?: (exampleId: string) => void;
}

export default function Toolbar({
  circuitState,
  onClear,
  onToggleSimulation,
  onToggleLearnMode,
  onToggleTutorial,
  onLoadExample,
}: ToolbarProps) {
  const [showExamples, setShowExamples] = useState(false);

  const examples = [
    { id: 'half-adder', name: 'Half Adder' },
    { id: 'full-adder', name: 'Full Adder' },
    { id: 'mux-2to1', name: '2-to-1 MUX' },
    { id: 'basic-alu', name: 'Basic ALU' },
    { id: '4bit-adder', name: '4-bit Adder' },
  ];

  const buttons = [
    {
      icon: circuitState.isSimulating ? Pause : Play,
      label: circuitState.isSimulating ? 'Pause' : 'Play',
      onClick: onToggleSimulation,
      color: 'text-neon-green',
    },
    {
      icon: RotateCcw,
      label: 'Reset',
      onClick: () => {},
      color: 'text-neon-blue',
    },
    {
      icon: Trash2,
      label: 'Clear',
      onClick: onClear,
      color: 'text-neon-pink',
    },
    {
      icon: BookOpen,
      label: circuitState.learnMode ? 'Learn: ON' : 'Learn',
      onClick: onToggleLearnMode,
      color: circuitState.learnMode ? 'text-neon-green' : 'text-gray-400',
    },
    {
      icon: Lightbulb,
      label: 'Tutorial',
      onClick: onToggleTutorial,
      color: 'text-yellow-400',
    },
  ];

  return (
    <div className="flex items-center gap-2 relative">
      {buttons.map((button, index) => (
        <motion.button
          key={index}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={button.onClick}
          className="glass-card px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/20 transition-all group"
          title={button.label}
        >
          <button.icon className={`w-4 h-4 ${button.color} group-hover:animate-pulse-glow`} />
          <span className="hidden lg:inline text-sm">{button.label}</span>
        </motion.button>
      ))}

      {/* Examples dropdown */}
      <div className="relative">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowExamples(!showExamples)}
          className="glass-card px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/20 transition-all group"
        >
          <Upload className="w-4 h-4 text-neon-purple group-hover:animate-pulse-glow" />
          <span className="hidden lg:inline text-sm">Examples</span>
          <ChevronDown className={`w-3 h-3 transition-transform ${showExamples ? 'rotate-180' : ''}`} />
        </motion.button>

        <AnimatePresence>
          {showExamples && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full right-0 mt-2 glass-dark rounded-lg border border-white/10 overflow-hidden z-50 min-w-48"
            >
              {examples.map((example) => (
                <motion.button
                  key={example.id}
                  whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                  onClick={() => {
                    if (onLoadExample) onLoadExample(example.id);
                    setShowExamples(false);
                  }}
                  className="w-full px-4 py-2 text-left text-sm hover:text-neon-blue transition-colors"
                >
                  {example.name}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
