'use client';

import { motion } from 'framer-motion';
import { GateType } from '@/types/circuit';
import { getGateDescription, generateTruthTable } from '@/lib/gateLogic';
import { Info } from 'lucide-react';

interface GatePaletteProps {
  onAddGate: (type: GateType, position: { x: number; y: number }) => void;
  onShowTruthTable: (type: GateType) => void;
  learnMode: boolean;
}

const GATE_TYPES: GateType[] = ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'];

export default function GatePalette({ onAddGate, onShowTruthTable, learnMode }: GatePaletteProps) {
  const handleDragStart = (e: React.DragEvent, gateType: GateType) => {
    e.dataTransfer.setData('gateType', gateType);
  };

  return (
    <motion.div
      initial={{ x: -300 }}
      animate={{ x: 0 }}
      className="w-72 glass-dark border-r border-white/10 p-4 overflow-y-auto scrollbar-hide"
    >
      <div className="mb-6">
        <h2 className="font-display text-xl font-bold text-gradient mb-2">Gate Palette</h2>
        <p className="text-sm text-gray-400">Drag gates onto the canvas</p>
      </div>

      {/* Logic Gates */}
      <div className="space-y-3 mb-6">
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Logic Gates</h3>
        {GATE_TYPES.map((type) => {
          const { name, description, symbol } = getGateDescription(type);
          return (
            <motion.div
              key={type}
              draggable
              onDragStart={(e) => handleDragStart(e, type)}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-3 rounded-lg cursor-move group relative overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-purple/10 to-neon-pink/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 flex items-center justify-center font-display text-xl font-bold text-neon-blue">
                    {symbol}
                  </div>
                  <div>
                    <div className="font-semibold">{type}</div>
                    {learnMode && (
                      <div className="text-xs text-gray-400 mt-1">{name}</div>
                    )}
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => onShowTruthTable(type)}
                  className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                >
                  <Info className="w-4 h-4 text-neon-blue" />
                </motion.button>
              </div>

              {learnMode && (
                <div className="text-xs text-gray-400 mt-2 relative z-10">
                  {description}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Input/Output */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider">Components</h3>
        
        {['INPUT', 'OUTPUT'].map((type) => {
          const gateType = type as GateType;
          const { name, description, symbol } = getGateDescription(gateType);
          return (
            <motion.div
              key={type}
              draggable
              onDragStart={(e) => handleDragStart(e, gateType)}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card p-3 rounded-lg cursor-move group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-neon-green/0 via-neon-green/10 to-neon-green/0 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 flex items-center gap-3">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-display text-sm font-bold ${
                  type === 'INPUT' ? 'bg-neon-pink/20 text-neon-pink' : 'bg-neon-green/20 text-neon-green'
                }`}>
                  {symbol}
                </div>
                <div>
                  <div className="font-semibold">{type}</div>
                  {learnMode && (
                    <div className="text-xs text-gray-400 mt-1">{description}</div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
