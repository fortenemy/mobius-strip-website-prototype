import { motion } from 'motion/react';
import { useState, useEffect, useRef } from 'react';

export function InteractiveMobius() {
  const [twists, setTwists] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    let angleY = 0;
    const angleX = 0.3; // Slight tilt for better 3D effect

    // Point structure for 3D coordinates
    interface Point3D {
      x: number;
      y: number;
      z: number;
    }

    // Rotate point around Y axis
    const rotateY = (point: Point3D, angle: number): Point3D => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x * cos - point.z * sin,
        y: point.y,
        z: point.x * sin + point.z * cos
      };
    };

    // Rotate point around X axis
    const rotateX = (point: Point3D, angle: number): Point3D => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      return {
        x: point.x,
        y: point.y * cos - point.z * sin,
        z: point.y * sin + point.z * cos
      };
    };

    // Project 3D point to 2D with perspective
    const project = (point: Point3D, width: number, height: number) => {
      const scale = 80;
      const perspective = 600;
      const factor = perspective / (perspective + point.z);
      return {
        x: width / 2 + point.x * scale * factor,
        y: height / 2 + point.y * scale * factor,
        z: point.z
      };
    };

    // Möbius strip parametric equations with variable twists
    const mobiusPoint = (u: number, v: number, numTwists: number): Point3D => {
      const R = 1.5; // Major radius
      const twistAngle = u * numTwists / 2;
      return {
        x: (R + v * Math.cos(twistAngle)) * Math.cos(u),
        y: (R + v * Math.cos(twistAngle)) * Math.sin(u),
        z: v * Math.sin(twistAngle)
      };
    };

    const drawMobius = () => {
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      // Create mesh for Möbius strip
      const uSteps = 60;
      const vSteps = 8;
      const strips: Array<{points: Array<{x: number, y: number, z: number}>, color: string}> = [];

      for (let i = 0; i < uSteps; i++) {
        for (let j = 0; j < vSteps; j++) {
          const u1 = (i / uSteps) * Math.PI * 2;
          const u2 = ((i + 1) / uSteps) * Math.PI * 2;
          const v1 = -0.5 + (j / vSteps);
          const v2 = -0.5 + ((j + 1) / vSteps);

          // Calculate 4 corners of quad with current twist count
          let p1 = mobiusPoint(u1, v1, twists);
          let p2 = mobiusPoint(u2, v1, twists);
          let p3 = mobiusPoint(u2, v2, twists);
          let p4 = mobiusPoint(u1, v2, twists);

          // Apply rotations
          p1 = rotateX(rotateY(p1, angleY), angleX);
          p2 = rotateX(rotateY(p2, angleY), angleX);
          p3 = rotateX(rotateY(p3, angleY), angleX);
          p4 = rotateX(rotateY(p4, angleY), angleX);

          // Calculate average Z for depth sorting
          const avgZ = (p1.z + p2.z + p3.z + p4.z) / 4;

          // Project to 2D
          const proj1 = project(p1, width, height);
          const proj2 = project(p2, width, height);
          const proj3 = project(p3, width, height);
          const proj4 = project(p4, width, height);

          // Color based on position
          const normalizedU = (u1 / (Math.PI * 2));
          const hue = 260 + Math.sin(normalizedU * Math.PI * 2) * 15;
          const lightness = 45 + avgZ * 8;
          const saturation = 70 + Math.abs(v1) * 30;

          strips.push({
            points: [proj1, proj2, proj3, proj4],
            color: `hsl(${hue}, ${saturation}%, ${lightness}%)`
          });
        }
      }

      // Sort by average Z (painter's algorithm)
      strips.sort((a, b) => {
        const avgZa = a.points.reduce((sum, p) => sum + p.z, 0) / a.points.length;
        const avgZb = b.points.reduce((sum, p) => sum + p.z, 0) / b.points.length;
        return avgZa - avgZb;
      });

      // Draw all quads
      strips.forEach(strip => {
        ctx.beginPath();
        ctx.moveTo(strip.points[0].x, strip.points[0].y);
        ctx.lineTo(strip.points[1].x, strip.points[1].y);
        ctx.lineTo(strip.points[2].x, strip.points[2].y);
        ctx.lineTo(strip.points[3].x, strip.points[3].y);
        ctx.closePath();
        
        ctx.fillStyle = strip.color;
        ctx.fill();
        
        // Add subtle stroke for definition
        ctx.strokeStyle = `${strip.color}dd`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Add glow effect on edges
      const edgeSteps = 80;
      for (let i = 0; i < edgeSteps; i++) {
        const u = (i / edgeSteps) * Math.PI * 2;
        
        // Outer edge
        let p1 = mobiusPoint(u, 0.5, twists);
        p1 = rotateX(rotateY(p1, angleY), angleX);
        const proj1 = project(p1, width, height);
        
        const normalizedU = (u / (Math.PI * 2));
        const hue = 260 + Math.sin(normalizedU * Math.PI * 2) * 15;
        
        // Draw edge highlights
        if (i < edgeSteps - 1) {
          const u_next = ((i + 1) / edgeSteps) * Math.PI * 2;
          let p1_next = mobiusPoint(u_next, 0.5, twists);
          p1_next = rotateX(rotateY(p1_next, angleY), angleX);
          const proj1_next = project(p1_next, width, height);
          
          if (p1.z > 0) {
            ctx.beginPath();
            ctx.moveTo(proj1.x, proj1.y);
            ctx.lineTo(proj1_next.x, proj1_next.y);
            ctx.strokeStyle = `hsla(${hue}, 80%, 70%, 0.6)`;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }
      }

      angleY += 0.008;
      animationFrame = requestAnimationFrame(drawMobius);
    };

    drawMobius();

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, [twists]);

  return (
    <section className="relative py-32 px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-5xl text-white mb-4">
            Eksperymentuj z <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Wstęgą</span>
          </h2>
          <p className="text-xl text-slate-400">
            Zobacz jak zmienia się wstęga przy różnej liczbie przekręceń
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 rounded-3xl blur-3xl" />
          
          <div className="relative p-12 bg-slate-900/50 backdrop-blur-sm border border-indigo-500/20 rounded-3xl">
            <div className="mb-8">
              <label className="block text-white mb-4">
                Liczba przekręceń: <span className="text-indigo-400">{twists}</span>
              </label>
              <input
                type="range"
                min="1"
                max="5"
                value={twists}
                onChange={(e) => setTwists(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-sm text-slate-500 mt-2">
                <span>1</span>
                <span>2</span>
                <span>3</span>
                <span>4</span>
                <span>5</span>
              </div>
            </div>

            <div className="flex items-center justify-center min-h-[300px]">
              <div className="relative">
                <motion.div
                  key={twists}
                  className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-3xl blur-2xl"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: [0.3, 0.5, 0.3],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <canvas
                  ref={canvasRef}
                  width={400}
                  height={300}
                  className="relative z-10"
                />
              </div>
            </div>

            <div className="mt-8 p-6 bg-indigo-500/10 border border-indigo-500/30 rounded-xl">
              <p className="text-indigo-300">
                {twists === 1 && "Klasyczna wstęga Mobiusa - jedna strona, jedna krawędź. Powierzchnia nieorientowalna."}
                {twists === 2 && "Dwa przekręcenia tworzą powierzchnię orientowalną z dwiema stronami."}
                {twists === 3 && "Trzy przekręcenia - znowu powierzchnia nieorientowalna, podobna do klasycznej wstęgi."}
                {twists === 4 && "Cztery przekręcenia dają powierzchnię orientowalną."}
                {twists === 5 && "Pięć przekręceń tworzy złożoną powierzchnię nieorientowalną."}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
