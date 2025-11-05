'use client';

import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { GateType } from '@/types/circuit';
import { generateTruthTable, getGateDescription } from '@/lib/gateLogic';

interface TruthTableModalProps {
  gateType: GateType;
  onClose: () => void;
}

export default function TruthTableModal({ gateType, onClose }: TruthTableModalProps) {
  const truthTable = generateTruthTable(gateType);
  const { name, description, symbol } = getGateDescription(gateType);
  const inputLabels = gateType === 'NOT' ? ['A'] : gateType === 'INPUT' ? [] : ['A', 'B'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-dark rounded-2xl p-6 max-w-md w-full relative overflow-hidden"
      >
        {/* Animated border */}
        <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-2xl opacity-75 blur-sm" />
        
        <div className="relative bg-cyber-dark rounded-xl p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-neon-blue/30 to-neon-purple/30 flex items-center justify-center font-display text-xl font-bold text-neon-blue">
                {symbol}
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold">{gateType}</h2>
                <p className="text-sm text-gray-400">{name}</p>
              </div>
            </div>
            
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Description */}
          <p className="text-sm text-gray-300 mb-6">{description}</p>

          {/* Truth Table */}
          {truthTable.length > 0 && (
            <div className="overflow-hidden rounded-lg border border-white/10">
              <table className="w-full">
                <thead className="bg-white/5">
                  <tr>
                    {inputLabels.map((label, i) => (
                      <th key={i} className="px-4 py-2 text-left text-sm font-semibold text-neon-blue">
                        {label}
                      </th>
                    ))}
                    {inputLabels.length === 0 && (
                      <th className="px-4 py-2 text-left text-sm font-semibold text-neon-blue">Input</th>
                    )}
                    <th className="px-4 py-2 text-left text-sm font-semibold text-neon-green">Output</th>
                  </tr>
                </thead>
                <tbody>
                  {truthTable.map((row, i) => (
                    <motion.tr
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-t border-white/5 hover:bg-white/5 transition-colors"
                    >
                      {row.inputs.length > 0 ? (
                        row.inputs.map((val, j) => (
                          <td key={j} className="px-4 py-2">
                            <span className={`font-mono font-bold ${val === 1 ? 'text-neon-green' : 'text-neon-pink'}`}>
                              {val}
                            </span>
                          </td>
                        ))
                      ) : (
                        <td className="px-4 py-2">
                          <span className="text-gray-400 text-sm">Toggle</span>
                        </td>
                      )}
                      <td className="px-4 py-2">
                        <span className={`font-mono font-bold ${row.output === 1 ? 'text-neon-green' : row.output === 0 ? 'text-neon-pink' : 'text-gray-500'}`}>
                          {row.output ?? '-'}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Learn more */}
          <div className="mt-6 p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
            <p className="text-xs text-gray-300">
              <strong>Tip:</strong> Click INPUT switches on the canvas to toggle them between 0 and 1.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
