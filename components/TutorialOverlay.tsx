'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

interface TutorialOverlayProps {
  onClose: () => void;
}

const tutorialSteps = [
  {
    title: 'Welcome to LogSim',
    description: 'Learn to build digital circuits with stunning visuals and real-time simulation.',
    icon: '1',
  },
  {
    title: 'Drag and Drop Gates',
    description: 'Grab any logic gate from the left sidebar and drag it onto the canvas to start building.',
    icon: '2',
  },
  {
    title: 'Connect Gates with Wires',
    description: 'Click on the output connector (right side) of a gate, then click on an input connector (left side) of another gate to create a wire.',
    icon: '3',
  },
  {
    title: 'Toggle Input Switches',
    description: 'Click on INPUT gates to toggle between 0 (red) and 1 (green). Watch the signals propagate through your circuit.',
    icon: '4',
  },
  {
    title: 'Learn Mode and Truth Tables',
    description: 'Enable Learn Mode to see detailed descriptions. Click the info icon on any gate to view its truth table.',
    icon: '5',
  },
  {
    title: 'Pre-built Examples',
    description: 'Load example circuits like Half Adder, Full Adder, and more to learn how they work.',
    icon: '6',
  },
  {
    title: 'Ready to Build',
    description: 'Start creating your own digital logic circuits. Have fun and experiment with different combinations.',
    icon: '7',
  },
];

export default function TutorialOverlay({ onClose }: TutorialOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSkip = () => {
    onClose();
  };

  const step = tutorialSteps[currentStep];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
    >
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-neon-blue rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random(),
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 50 }}
        className="glass-dark rounded-3xl p-8 max-w-2xl w-full relative overflow-hidden"
      >
        {/* Animated gradient border */}
        <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-3xl opacity-75 blur-md" />
        
        <div className="relative bg-cyber-dark rounded-2xl p-8">
          {/* Close button */}
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleSkip}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </motion.button>

          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {tutorialSteps.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-all ${
                  i <= currentStep ? 'bg-gradient-to-r from-neon-blue to-neon-purple' : 'bg-white/10'
                }`}
              />
            ))}
          </div>

          {/* Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="text-center mb-8"
            >
              <div className="text-6xl mb-4 font-bold text-neon-blue">{step.icon}</div>
              <h2 className="font-display text-3xl font-bold text-gradient mb-4">
                {step.title}
              </h2>
              <p className="text-lg text-gray-300">
                {step.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={`glass-card px-6 py-3 rounded-lg flex items-center gap-2 ${
                currentStep === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white/20'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Previous</span>
            </motion.button>

            <div className="text-sm text-gray-400">
              {currentStep + 1} / {tutorialSteps.length}
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 217, 255, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="px-6 py-3 bg-gradient-to-r from-neon-blue to-neon-purple rounded-lg font-semibold flex items-center gap-2"
            >
              <span>{currentStep === tutorialSteps.length - 1 ? 'Get Started' : 'Next'}</span>
              {currentStep === tutorialSteps.length - 1 ? (
                <Sparkles className="w-5 h-5" />
              ) : (
                <ChevronRight className="w-5 h-5" />
              )}
            </motion.button>
          </div>

          {/* Skip button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSkip}
            className="mt-4 w-full text-center text-sm text-gray-400 hover:text-white transition-colors"
          >
            Skip tutorial
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
