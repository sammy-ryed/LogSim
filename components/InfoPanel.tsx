'use client';

import { motion } from 'framer-motion';
import { CircuitState } from '@/types/circuit';
import { Activity, Zap, Link2 } from 'lucide-react';

interface InfoPanelProps {
  circuitState: CircuitState;
}

export default function InfoPanel({ circuitState }: InfoPanelProps) {
  const gateCount = circuitState.gates.length;
  const wireCount = circuitState.wires.length;
  const activeGates = circuitState.gates.filter(g => g.outputValue === 1).length;

  return (
    <motion.div
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      className="w-64 glass-dark border-l border-white/10 p-4"
    >
      <h2 className="font-display text-xl font-bold text-gradient mb-4">Circuit Info</h2>

      <div className="space-y-4">
        {/* Gate count */}
        <div className="glass-card p-3 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Gates</span>
            <Activity className="w-4 h-4 text-neon-blue" />
          </div>
          <div className="text-2xl font-bold">{gateCount}</div>
        </div>

        {/* Wire count */}
        <div className="glass-card p-3 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Connections</span>
            <Link2 className="w-4 h-4 text-neon-purple" />
          </div>
          <div className="text-2xl font-bold">{wireCount}</div>
        </div>

        {/* Active gates */}
        <div className="glass-card p-3 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Active Gates</span>
            <Zap className="w-4 h-4 text-neon-green" />
          </div>
          <div className="text-2xl font-bold">{activeGates}</div>
        </div>

        {/* Simulation status */}
        <div className="glass-card p-3 rounded-lg">
          <div className="text-sm text-gray-400 mb-2">Status</div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${circuitState.isSimulating ? 'bg-neon-green animate-pulse' : 'bg-gray-600'}`} />
            <span className="text-sm">{circuitState.isSimulating ? 'Running' : 'Paused'}</span>
          </div>
        </div>

        {/* Speed control */}
        <div className="glass-card p-3 rounded-lg">
          <div className="text-sm text-gray-400 mb-2">Speed</div>
          <div className="text-sm">{circuitState.simulationSpeed}ms</div>
          <input
            type="range"
            min="100"
            max="2000"
            step="100"
            value={circuitState.simulationSpeed}
            onChange={(e) => {
              // TODO: Update simulation speed
            }}
            className="w-full mt-2"
          />
        </div>
      </div>

      {/* Tips */}
      <div className="mt-6 glass-card p-3 rounded-lg">
        <div className="text-sm font-semibold text-neon-blue mb-2">Quick Tips</div>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Drag gates from palette</li>
          <li>• Click INPUT to toggle</li>
          <li>• Click output then input to wire</li>
          <li>• Delete key removes selected</li>
        </ul>
      </div>
    </motion.div>
  );
}
