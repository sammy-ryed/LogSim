'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Sparkles, Cpu, ArrowRight, Github, Play } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

  const features = [
    {
      icon: Zap,
      title: 'Real-Time Simulation',
      description: 'Watch signals flow through your circuits with animated pulses and glowing wires',
    },
    {
      icon: Cpu,
      title: '7 Logic Gates',
      description: 'AND, OR, NOT, NAND, NOR, XOR, XNOR - All with beautiful, distinct designs',
    },
    {
      icon: Sparkles,
      title: 'Pre-built Examples',
      description: 'Learn from Half Adders, Full Adders, Multiplexers, and even a basic ALU',
    },
  ];

  return (
    <div className="min-h-screen gradient-bg overflow-hidden relative">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-neon-blue rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{
              opacity: 0,
            }}
            animate={{
              y: [0, -100],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Noise texture overlay */}
      <div className="noise-texture absolute inset-0" />

      {/* Main content */}
      <div className="relative z-10">
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="container mx-auto px-6 py-6 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <Cpu className="w-8 h-8 text-neon-blue" />
            </motion.div>
            <span className="font-display text-2xl font-bold text-gradient">
              LogSim
            </span>
          </div>
          
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glass-card px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-white/20"
          >
            <Github className="w-5 h-5" />
            <span className="hidden sm:inline">Star on GitHub</span>
          </motion.a>
        </motion.nav>

        {/* Hero section */}
        <div className="container mx-auto px-6 py-20 md:py-32">
          <div className="max-w-5xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-8"
            >
              <div className="glass-card px-4 py-2 rounded-full inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-neon-pink" />
                <span className="text-sm">Built with Next.js and Framer Motion</span>
              </div>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
            >
              Build Digital Logic.
              <br />
              <span className="text-gradient animate-gradient-shift bg-200">
                Visually. Beautifully.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto"
            >
              An interactive logic gate simulator with stunning animations and real-time signal
              propagation. Learn Boolean logic the fun way.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/simulator">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 217, 255, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                  className="group relative px-8 py-4 bg-gradient-to-r from-neon-blue to-neon-purple rounded-xl font-semibold text-lg overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Start Building
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-pink"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              </Link>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20"
              >
                View Examples
              </motion.button>
            </motion.div>
          </div>

          {/* Feature cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-32 grid md:grid-cols-3 gap-6 max-w-5xl mx-auto"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                onHoverStart={() => setHoveredFeature(index)}
                onHoverEnd={() => setHoveredFeature(null)}
                whileHover={{ y: -8 }}
                className="glass-dark rounded-2xl p-6 relative overflow-hidden group cursor-pointer"
              >
                {/* Animated gradient border */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(45deg, #00D9FF, #8B5CF6, #FF006E, #00D9FF)',
                    backgroundSize: '300% 300%',
                  }}
                  animate={{
                    backgroundPosition: hoveredFeature === index ? ['0% 50%', '100% 50%', '0% 50%'] : '0% 50%',
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <div className="absolute inset-[2px] bg-cyber-dark rounded-2xl" />
                
                {/* Content */}
                <div className="relative z-10">
                  <feature.icon className="w-12 h-12 text-neon-blue mb-4 animate-breathe" />
                  <h3 className="font-display text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-400">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Demo preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mt-20 max-w-4xl mx-auto"
          >
            <div className="glass-dark rounded-3xl p-4 relative overflow-hidden group">
              {/* Animated border */}
              <div className="absolute -inset-0.5 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink rounded-3xl opacity-75 group-hover:opacity-100 blur-sm" />
              
              <div className="relative bg-cyber-darker rounded-2xl p-8 aspect-video flex items-center justify-center">
                <div className="text-center">
                  <Cpu className="w-24 h-24 text-neon-blue mx-auto mb-4 animate-pulse-glow" />
                  <p className="text-xl text-gray-400">Circuit simulator preview</p>
                  <p className="text-sm text-gray-500 mt-2">Click "Start Building" to begin!</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
