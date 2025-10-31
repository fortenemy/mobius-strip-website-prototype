import { motion } from 'motion/react';
import { Recycle, Factory, Cpu, BookOpen, Sparkles, Atom } from 'lucide-react';

export function Applications() {
  const applications = [
    {
      icon: Recycle,
      title: "Symbol Recyklingu",
      description: "Najbardziej znane zastosowanie - trzy strzałki tworzące wstęgę Möbiusa reprezentują ciągły cykl.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Factory,
      title: "Taśmy Przenośnikowe",
      description: "Wykorzystywane w przemyśle, gdzie taśma zużywa się równomiernie z obu stron.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Cpu,
      title: "Układy Elektroniczne",
      description: "Koncepcja wykorzystywana w projektowaniu obwodów i topologii sieci.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: BookOpen,
      title: "Literatura i Sztuka",
      description: "Motyw w literaturze science fiction i dziełach artystycznych jako symbol nieskończoności.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Sparkles,
      title: "Biżuteria i Design",
      description: "Popularna forma w projektowaniu pierścionków, wisiorków i elementów dekoracyjnych.",
      gradient: "from-yellow-500 to-amber-500"
    },
    {
      icon: Atom,
      title: "Fizyka i Chemia",
      description: "Model dla niektórych cząsteczek organicznych i struktur molekularnych.",
      gradient: "from-indigo-500 to-violet-500"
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
            Zastosowania w <span className="bg-gradient-to-r from-green-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">Rzeczywistości</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Wstęga Möbiusa znajduje praktyczne zastosowanie w wielu dziedzinach - od przemysłu po sztukę
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, index) => (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${app.gradient} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-all duration-300`} />
              
              <div className="relative h-full p-8 bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl hover:border-indigo-500/30 transition-all">
                <div className={`w-16 h-16 bg-gradient-to-br ${app.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <app.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl text-white mb-4">{app.title}</h3>
                <p className="text-slate-400">{app.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24 text-center"
        >
          <div className="inline-block p-8 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-indigo-500/30 rounded-3xl">
            <p className="text-slate-300 mb-2">
              "W matematyce piękno i prostota często idą w parze"
            </p>
            <p className="text-indigo-400">— August Ferdinand Möbius</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
