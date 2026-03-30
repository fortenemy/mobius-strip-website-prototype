import { motion } from 'motion/react';
import { Infinity, Layers, RotateCw } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Layers,
      title: "Jedna Strona",
      description: "Wstęga Mobiusa posiada tylko jedną stronę - jeśli zaczniesz rysować linię wzdłuż powierzchni, wrócisz do punktu startowego po drugiej 'stronie'."
    },
    {
      icon: RotateCw,
      title: "Jedna Krawędź",
      description: "Ta fascynująca powierzchnia ma tylko jedną krawędź, którą można śledzić bez odrywania palca."
    },
    {
      icon: Infinity,
      title: "Symbol Nieskończoności",
      description: "Wstęga Mobiusa jest często używana jako symbol nieskończoności i ciągłości w matematyce i sztuce."
    }
  ];

  return (
    <section className="relative py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl text-white mb-4">
            Czym jest <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">Wstęga Mobiusa</span>?
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Powierzchnia topologiczna powstała przez sklejenie końców prostokątnego paska papieru po przekręceniu jednego z nich o 180°
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
              <div className="relative h-full p-8 bg-slate-900/50 backdrop-blur-sm border border-indigo-500/20 rounded-2xl hover:border-indigo-500/40 transition-all">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl text-white mb-4">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}