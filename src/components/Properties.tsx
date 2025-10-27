import { motion } from 'motion/react';
import { Calculator, Scissors, Palette, Award } from 'lucide-react';

export function Properties() {
  const properties = [
    {
      icon: Calculator,
      title: "Właściwości Matematyczne",
      items: [
        "Charakterystyka Eulera: χ = 0",
        "Powierzchnia nieorientowalna",
        "Rodzaj powierzchni: 1",
        "Grupa podstawowa: Z"
      ],
      color: "from-indigo-500 to-blue-500"
    },
    {
      icon: Scissors,
      title: "Ciekawostki",
      items: [
        "Przecięcie wzdłuż środka daje jeden długi pasek",
        "Można stworzyć z papieru w 30 sekund",
        "Ma połowę powierzchni dwustronnej wstęgi",
        "Nie można pokolorować dwoma kolorami"
      ],
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: Palette,
      title: "Zastosowania w Sztuce",
      items: [
        "Rzeźby Maxa Billa",
        "Logo recyklingu",
        "Architektura nowoczesna",
        "Design biżuterii"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Award,
      title: "Historia",
      items: [
        "Odkryta w 1858 roku",
        "August Ferdinand Möbius",
        "Niezależnie odkryta przez Listinga",
        "Rewolucja w topologii"
      ],
      color: "from-cyan-500 to-teal-500"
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
            Właściwości & <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">Fakty</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {properties.map((property, index) => (
            <motion.div
              key={property.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="h-full p-6 bg-slate-900/50 backdrop-blur-sm border border-slate-700/50 rounded-xl hover:border-indigo-500/30 transition-all">
                <div className={`w-12 h-12 bg-gradient-to-br ${property.color} rounded-lg flex items-center justify-center mb-4`}>
                  <property.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl text-white mb-4">{property.title}</h3>
                <ul className="space-y-2">
                  {property.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-400">
                      <span className="text-indigo-400 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
