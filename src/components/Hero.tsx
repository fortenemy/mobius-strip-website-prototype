import { motion } from 'motion/react';
import { MobiusRibbon } from './MobiusRibbon';
import { ArrowDown } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-8">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-indigo-500/20 to-violet-500/20 rounded-full border border-indigo-500/30"
          >
            <span className="text-indigo-300">Matematyka • Topologia • Nieskończoność</span>
          </motion.div>

          <h1 className="text-7xl text-white tracking-tight">
            Wstęga
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Möbiusa
            </span>
          </h1>

          <p className="text-xl text-slate-300 max-w-lg">
            Fascynująca powierzchnia jednostronna odkryta przez Augusta Ferdinanda Möbiusa w 1858 roku. 
            Jedna strona. Jedna krawędź. Nieskończone możliwości.
          </p>

          <div className="flex gap-4 pt-4">
            <button className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-lg text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all">
              Odkryj Więcej
            </button>
            <button className="px-6 py-3 border border-indigo-500/50 rounded-lg text-indigo-300 hover:bg-indigo-500/10 transition-all">
              Zobacz Właściwości
            </button>
          </div>
        </motion.div>

        {/* Right side - 3D Möbius representation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <MobiusRibbon />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6 text-indigo-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
