'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CircuitState, GateType, Position, Gate, Wire, ConnectionPoint } from '@/types/circuit';
import { evaluateGate, getGateInputCount, getGateOutputCount, getSignalColor } from '@/lib/gateLogic';

interface CanvasProps {
  circuitState: CircuitState;
  setCircuitState: React.Dispatch<React.SetStateAction<CircuitState>>;
  connectingFrom: { gateId: string; type: 'input' | 'output'; index: number } | null;
  setConnectingFrom: React.Dispatch<React.SetStateAction<{ gateId: string; type: 'input' | 'output'; index: number } | null>>;
  onTriggerConfetti: () => void;
}

export default function Canvas({
  circuitState,
  setCircuitState,
  connectingFrom,
  setConnectingFrom,
  onTriggerConfetti,
}: CanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState<Position>({ x: 0, y: 0 });
  const [hoveredConnection, setHoveredConnection] = useState<{ gateId: string; type: 'input' | 'output'; index: number } | null>(null);
  const [selectedGateId, setSelectedGateId] = useState<string | null>(null);

  // Handle drop to add gate
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const gateType = e.dataTransfer.getData('gateType') as GateType;
    if (!gateType || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const position = {
      x: e.clientX - rect.left - 40, // Center the gate
      y: e.clientY - rect.top - 40,
    };

    const newGate: Gate = {
      id: Math.random().toString(36).substring(2, 11),
      type: gateType,
      position,
      inputs: [],
      outputs: [],
      inputValues: Array(getGateInputCount(gateType)).fill(null),
      outputValue: gateType === 'INPUT' ? 0 : null,
    };

    setCircuitState(prev => ({
      ...prev,
      gates: [...prev.gates, newGate],
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  // Handle mouse move for wire preview
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Get connection point position
  const getConnectionPosition = (gate: Gate, type: 'input' | 'output', index: number): Position => {
    const gateWidth = 80;
    const gateHeight = 80;
    const inputCount = getGateInputCount(gate.type);

    if (type === 'output') {
      return {
        x: gate.position.x + gateWidth,
        y: gate.position.y + (gateHeight / 2),
      };
    } else {
      // Distribute inputs evenly on left side
      const spacing = gateHeight / (inputCount + 1);
      return {
        x: gate.position.x,
        y: gate.position.y + spacing * (index + 1),
      };
    }
  };

  // Handle connection point click
  const handleConnectionClick = (gateId: string, type: 'input' | 'output', index: number) => {
    if (!connectingFrom) {
      // Start connection from output
      if (type === 'output') {
        setConnectingFrom({ gateId, type, index });
      }
    } else {
      // Complete connection to input
      if (type === 'input' && connectingFrom.type === 'output') {
        const fromGate = circuitState.gates.find(g => g.id === connectingFrom.gateId);
        const toGate = circuitState.gates.find(g => g.id === gateId);
        
        if (fromGate && toGate && connectingFrom.gateId !== gateId) {
          const newWire: Wire = {
            id: Math.random().toString(36).substring(2, 11),
            from: {
              gateId: connectingFrom.gateId,
              type: 'output',
              index: connectingFrom.index,
              position: getConnectionPosition(fromGate, 'output', connectingFrom.index),
            },
            to: {
              gateId,
              type: 'input',
              index,
              position: getConnectionPosition(toGate, 'input', index),
            },
            value: fromGate.outputValue,
          };

          setCircuitState(prev => ({
            ...prev,
            wires: [...prev.wires, newWire],
          }));
        }
      }
      setConnectingFrom(null);
    }
  };

  // Toggle input switch
  const handleGateClick = (gateId: string) => {
    setCircuitState(prev => ({
      ...prev,
      gates: prev.gates.map(gate => {
        if (gate.id === gateId && gate.type === 'INPUT') {
          return {
            ...gate,
            outputValue: gate.outputValue === 1 ? 0 : 1,
          };
        }
        return gate;
      }),
    }));
  };

  // Delete selected gate
  const handleDeleteGate = (gateId: string) => {
    setCircuitState(prev => {
      // Remove wires connected to this gate
      const newWires = prev.wires.filter(w => w.from.gateId !== gateId && w.to.gateId !== gateId);
      
      // Reset input values for gates that had wires from the deleted gate
      const newGates = prev.gates
        .filter(g => g.id !== gateId)
        .map(gate => {
          // Find if this gate had inputs from the deleted gate
          const hadInputFromDeleted = prev.wires.some(
            w => w.to.gateId === gate.id && w.from.gateId === gateId
          );
          
          if (hadInputFromDeleted) {
            // Reset the affected input values
            const newInputValues = gate.inputValues.map((val, idx) => {
              const wireToThisInput = prev.wires.find(
                w => w.to.gateId === gate.id && w.to.index === idx && w.from.gateId === gateId
              );
              return wireToThisInput ? null : val;
            });
            
            return {
              ...gate,
              inputValues: newInputValues,
              outputValue: gate.type === 'INPUT' ? gate.outputValue : null, // Reset output for non-INPUT gates
            };
          }
          
          return gate;
        });
      
      return {
        ...prev,
        gates: newGates,
        wires: newWires,
      };
    });
    setSelectedGateId(null);
  };

  // Handle keyboard delete
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedGateId) {
        handleDeleteGate(selectedGateId);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedGateId]);

  // Simulate circuit and update wire positions
  useEffect(() => {
    if (!circuitState.isSimulating) return;

    const interval = setInterval(() => {
      setCircuitState(prev => {
        const newGates = [...prev.gates];
        const newWires = prev.wires.map(wire => {
          const fromGate = newGates.find(g => g.id === wire.from.gateId);
          const toGate = newGates.find(g => g.id === wire.to.gateId);
          
          if (fromGate && toGate) {
            // Update wire positions based on current gate positions
            return {
              ...wire,
              from: {
                ...wire.from,
                position: getConnectionPosition(fromGate, 'output', wire.from.index),
              },
              to: {
                ...wire.to,
                position: getConnectionPosition(toGate, 'input', wire.to.index),
              },
              value: fromGate.outputValue,
            };
          }
          return wire;
        });

        // Update gate inputs from wires
        newWires.forEach(wire => {
          const toGate = newGates.find(g => g.id === wire.to.gateId);
          if (toGate && wire.to.index < toGate.inputValues.length) {
            toGate.inputValues[wire.to.index] = wire.value;
          }
        });

        // Evaluate gates
        let changed = true;
        let iterations = 0;
        const maxIterations = 100;

        while (changed && iterations < maxIterations) {
          changed = false;
          iterations++;

          newGates.forEach(gate => {
            if (gate.type === 'INPUT') return;

            const oldOutput = gate.outputValue;
            const newOutput = evaluateGate(gate.type, gate.inputValues);

            if (newOutput !== oldOutput) {
              gate.outputValue = newOutput;
              changed = true;
            }
          });
        }

        return { ...prev, gates: newGates, wires: newWires };
      });
    }, circuitState.simulationSpeed);

    return () => clearInterval(interval);
  }, [circuitState.isSimulating, circuitState.simulationSpeed, setCircuitState]);

  return (
    <div
      ref={canvasRef}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onMouseMove={handleMouseMove}
      onClick={() => setConnectingFrom(null)}
      className="w-full h-full relative bg-cyber-darker/50 overflow-hidden"
    >
      {/* Delete button for selected gate */}
      {selectedGateId && (() => {
        const selectedGate = circuitState.gates.find(g => g.id === selectedGateId);
        if (!selectedGate) return null;
        
        return (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteGate(selectedGateId);
            }}
            style={{
              position: 'absolute',
              left: selectedGate.position.x + 85,
              top: selectedGate.position.y - 5,
              zIndex: 100,
            }}
            className="w-8 h-8 rounded-full bg-red-500/90 hover:bg-red-600 border-2 border-red-300 
                       flex items-center justify-center cursor-pointer shadow-lg hover:shadow-red-500/50 
                       transition-all duration-200 hover:scale-110"
          >
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </motion.button>
        );
      })()}

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* SVG for wires */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Render wires */}
        {circuitState.wires.map(wire => {
          const fromGate = circuitState.gates.find(g => g.id === wire.from.gateId);
          const toGate = circuitState.gates.find(g => g.id === wire.to.gateId);
          if (!fromGate || !toGate) return null;

          // Always calculate current positions for accurate rendering
          const fromPos = getConnectionPosition(fromGate, 'output', 0);
          const toPos = getConnectionPosition(toGate, 'input', wire.to.index);

          const color = getSignalColor(wire.value, circuitState.theme);

          return (
            <g key={wire.id}>
              <path
                d={`M ${fromPos.x} ${fromPos.y} C ${fromPos.x + 50} ${fromPos.y}, ${toPos.x - 50} ${toPos.y}, ${toPos.x} ${toPos.y}`}
                stroke={color}
                strokeWidth="3"
                fill="none"
                filter={wire.value === 1 ? "url(#glow)" : undefined}
                className={wire.value === 1 ? 'animate-signal-flow' : ''}
                strokeDasharray={wire.value === 1 ? "10 10" : undefined}
              />
            </g>
          );
        })}

        {/* Wire preview when connecting */}
        {connectingFrom && (() => {
          const fromGate = circuitState.gates.find(g => g.id === connectingFrom.gateId);
          if (!fromGate) return null;
          const fromPos = getConnectionPosition(fromGate, 'output', 0);
          
          return (
            <path
              d={`M ${fromPos.x} ${fromPos.y} C ${fromPos.x + 50} ${fromPos.y}, ${mousePos.x - 50} ${mousePos.y}, ${mousePos.x} ${mousePos.y}`}
              stroke="#00D9FF"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5 5"
              opacity="0.6"
            />
          );
        })()}
      </svg>

      {/* Render gates */}
      {circuitState.gates.map(gate => {
        const inputCount = getGateInputCount(gate.type);
        const outputCount = getGateOutputCount(gate.type);

        return (
          <motion.div
            key={gate.id}
            drag
            dragMomentum={false}
            dragElastic={0}
            dragConstraints={canvasRef}
            dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
            onDragStart={(e, info) => {
              // Prevent drag from starting accidentally
              e.stopPropagation();
            }}
            onDragEnd={(e, info) => {
              // Only update if actually dragged (offset > 3px to prevent accidental moves)
              if (Math.abs(info.offset.x) > 3 || Math.abs(info.offset.y) > 3) {
                setCircuitState(prev => ({
                  ...prev,
                  gates: prev.gates.map(g =>
                    g.id === gate.id
                      ? { ...g, position: { x: gate.position.x + info.offset.x, y: gate.position.y + info.offset.y } }
                      : g
                  ),
                }));
              }
            }}
            onClick={(e) => {
              e.stopPropagation();
              // Select the gate
              setSelectedGateId(gate.id);
              // Only toggle INPUT gates
              if (gate.type === 'INPUT') {
                handleGateClick(gate.id);
              }
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            style={{
              position: 'absolute',
              left: gate.position.x,
              top: gate.position.y,
              boxShadow: selectedGateId === gate.id 
                ? '0 0 0 3px rgba(0, 217, 255, 0.6)' 
                : gate.outputValue === 1 
                  ? '0 0 20px rgba(0, 255, 136, 0.6)' 
                  : 'none',
            }}
            className={`w-20 h-20 rounded-lg cursor-grab active:cursor-grabbing transition-all ${
              gate.type === 'INPUT'
                ? gate.outputValue === 1
                  ? 'bg-neon-green/30 border-2 border-neon-green'
                  : 'bg-neon-pink/30 border-2 border-neon-pink'
                : gate.type === 'OUTPUT'
                ? gate.inputValues[0] === 1
                  ? 'bg-neon-green/30 border-2 border-neon-green animate-pulse-glow'
                  : 'bg-gray-700/30 border-2 border-gray-600'
                : 'glass-card'
            } ${gate.outputValue === 1 ? 'animate-breathe' : ''}`}
          >
            {/* Gate content */}
            <div className="w-full h-full flex items-center justify-center font-display font-bold text-sm relative pointer-events-none">
              {gate.type}
            </div>

            {/* Input connection points */}
            {Array.from({ length: inputCount }).map((_, index) => {
              const isConnected = circuitState.wires.some(
                w => w.to.gateId === gate.id && w.to.index === index
              );
              const isHovered = hoveredConnection?.gateId === gate.id && 
                               hoveredConnection?.type === 'input' && 
                               hoveredConnection?.index === index;
              const spacing = 80 / (inputCount + 1);
              
              return (
                <motion.div
                  key={`input-${index}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleConnectionClick(gate.id, 'input', index);
                  }}
                  onMouseEnter={() => setHoveredConnection({ gateId: gate.id, type: 'input', index })}
                  onMouseLeave={() => setHoveredConnection(null)}
                  whileHover={{ scale: 1.5 }}
                  className={`absolute w-3 h-3 rounded-full cursor-pointer pointer-events-auto ${
                    isConnected
                      ? 'bg-neon-blue border-2 border-white'
                      : isHovered || (connectingFrom?.type === 'output')
                      ? 'bg-neon-purple border-2 border-white animate-pulse'
                      : 'bg-gray-500 border-2 border-gray-700'
                  }`}
                  style={{
                    left: -6,
                    top: spacing * (index + 1) - 6,
                  }}
                />
              );
            })}

            {/* Output connection point */}
            {outputCount > 0 && (
              <motion.div
                onClick={(e) => {
                  e.stopPropagation();
                  handleConnectionClick(gate.id, 'output', 0);
                }}
                onMouseEnter={() => setHoveredConnection({ gateId: gate.id, type: 'output', index: 0 })}
                onMouseLeave={() => setHoveredConnection(null)}
                whileHover={{ scale: 1.5 }}
                className={`absolute w-3 h-3 rounded-full cursor-pointer pointer-events-auto ${
                  connectingFrom?.gateId === gate.id
                    ? 'bg-neon-green border-2 border-white animate-pulse'
                    : gate.outputValue === 1
                    ? 'bg-neon-green border-2 border-white'
                    : 'bg-gray-500 border-2 border-gray-700'
                }`}
                style={{
                  right: -6,
                  top: 40 - 6,
                }}
              />
            )}

            {gate.label && (
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 whitespace-nowrap pointer-events-none">
                {gate.label}
              </div>
            )}
          </motion.div>
        );
      })}

      {/* Connection instruction */}
      {connectingFrom && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 glass-card px-4 py-2 rounded-lg text-sm text-neon-blue pointer-events-none">
          Click on an input connector to complete the wire
        </div>
      )}
    </div>
  );
}
