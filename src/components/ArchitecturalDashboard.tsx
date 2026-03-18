import React from 'react';
import { ArchitecturalOutput } from '../types';
import { 
  Layout, 
  Box, 
  FileCheck, 
  Layers, 
  Euro, 
  Lightbulb, 
  ArrowRight,
  Maximize2,
  Info
} from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  data: ArchitecturalOutput;
}

export const ArchitecturalDashboard: React.FC<Props> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 bg-[#E4E3E0] min-h-screen font-sans text-[#141414]">
      {/* Header / Summary */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-12 bg-white p-8 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
      >
        <div className="flex items-center gap-3 mb-4">
          <Info className="w-6 h-6" />
          <h1 className="text-2xl font-bold uppercase tracking-tighter">Project Summary</h1>
        </div>
        <p className="text-lg leading-relaxed italic font-serif text-gray-700">
          {data.summary}
        </p>
      </motion.div>

      {/* Plan Section */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-7 bg-white p-6 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
      >
        <div className="flex items-center justify-between mb-6 border-b border-[#141414] pb-4">
          <div className="flex items-center gap-3">
            <Layout className="w-5 h-5" />
            <h2 className="text-xl font-bold uppercase tracking-tighter">2D Planning & Layout</h2>
          </div>
          <span className="font-mono text-sm bg-[#141414] text-white px-3 py-1">
            Total Area: {data.plan.area} m²
          </span>
        </div>
        
        <div className="space-y-4">
          {data.plan.spaces.map((space, idx) => (
            <div key={idx} className="flex items-start gap-4 p-4 border border-[#141414] hover:bg-[#141414] hover:text-white transition-colors group">
              <div className="font-mono text-xs opacity-50">0{idx + 1}</div>
              <div className="flex-1">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-bold uppercase">{space.name}</h3>
                  <span className="font-mono text-sm">{space.area} m²</span>
                </div>
                <p className="text-sm opacity-80">{space.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-6 p-4 bg-[#141414]/5 border-t border-[#141414]">
          <h4 className="text-xs font-bold uppercase mb-2">Circulation Logic</h4>
          <p className="text-sm italic font-serif">{data.plan.circulation}</p>
        </div>
      </motion.div>

      {/* Massing & 3D Section */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="lg:col-span-5 bg-white p-6 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
      >
        <div className="flex items-center gap-3 mb-6 border-b border-[#141414] pb-4">
          <Box className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-tighter">3D Massing Concepts</h2>
        </div>
        
        <div className="space-y-6">
          <div className="aspect-square bg-[#141414] flex items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            <Maximize2 className="w-12 h-12 text-white/20 group-hover:scale-110 transition-transform" />
            <div className="absolute bottom-4 left-4 text-white font-mono text-xs">
              VOLUMETRIC PREVIEW (CONCEPTUAL)
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-[#141414] pb-2">
              <span className="text-xs font-bold uppercase">Target Heights</span>
              <span className="font-mono">{data.massing.heights}</span>
            </div>
            {data.massing.volumes.map((vol, idx) => (
              <div key={idx} className="p-3 border border-[#141414]">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm uppercase">{vol.name}</span>
                  <span className="font-mono text-xs">{vol.dimensions}</span>
                </div>
                <div className="text-[10px] uppercase opacity-60">Material: {vol.material}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Normative & Compliance */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="lg:col-span-4 bg-[#141414] text-white p-6 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,0.2)]"
      >
        <div className="flex items-center gap-3 mb-6 border-b border-white/20 pb-4">
          <FileCheck className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-tighter">Normative Analysis</h2>
        </div>
        <div className="space-y-4">
          <div>
            <h4 className="text-[10px] font-bold uppercase mb-2 text-emerald-400">Compliance (CTE/Eurocodes)</h4>
            <ul className="space-y-2">
              {data.normative.compliance.map((item, i) => (
                <li key={i} className="text-sm flex gap-2">
                  <span className="text-emerald-400">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase mb-2 text-orange-400">Critical Risks</h4>
            <ul className="space-y-2">
              {data.normative.risks.map((item, i) => (
                <li key={i} className="text-sm flex gap-2">
                  <span className="text-orange-400">!</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Materials & Sustainability */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="lg:col-span-4 bg-white p-6 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
      >
        <div className="flex items-center gap-3 mb-6 border-b border-[#141414] pb-4">
          <Layers className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-tighter">Materials & Eco</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {data.materials.map((mat, i) => (
            <span key={i} className="px-3 py-1 border border-[#141414] text-xs font-bold uppercase hover:bg-[#141414] hover:text-white transition-colors cursor-default">
              {mat}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Cost Estimation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="lg:col-span-4 bg-white p-6 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
      >
        <div className="flex items-center gap-3 mb-6 border-b border-[#141414] pb-4">
          <Euro className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase tracking-tighter">Cost Estimation</h2>
        </div>
        <div className="text-3xl font-bold mb-4 tracking-tighter">{data.cost.estimate}</div>
        <div className="space-y-2">
          {data.cost.factors.map((factor, i) => (
            <div key={i} className="text-xs flex items-center gap-2 opacity-70">
              <ArrowRight className="w-3 h-3" /> {factor}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Alternatives & Refinement */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="lg:col-span-12 bg-white p-8 border border-[#141414] shadow-[4px_4px_0px_0px_rgba(20,20,20,1)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Lightbulb className="w-5 h-5" />
              <h3 className="text-lg font-bold uppercase tracking-tighter">Design Alternatives</h3>
            </div>
            <ul className="space-y-3">
              {data.alternatives.map((alt, i) => (
                <li key={i} className="text-sm p-3 bg-[#141414]/5 border-l-4 border-[#141414]">
                  {alt}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <ArrowRight className="w-5 h-5" />
              <h3 className="text-lg font-bold uppercase tracking-tighter">Refinement Path</h3>
            </div>
            <ul className="space-y-3">
              {data.refinement_instructions.map((inst, i) => (
                <li key={i} className="text-sm flex gap-3 items-start">
                  <span className="font-mono text-xs bg-[#141414] text-white w-5 h-5 flex items-center justify-center shrink-0">{i + 1}</span>
                  {inst}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
