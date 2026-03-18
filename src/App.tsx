import React, { useState } from 'react';
import { ArchitecturalOutput } from './types';
import { generateArchitecturalBrief } from './services/gemini';
import { ArchitecturalDashboard } from './components/ArchitecturalDashboard';
import { Send, Loader2, Compass, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [brief, setBrief] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<ArchitecturalOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!brief.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const result = await generateArchitecturalBrief(brief);
      setOutput(result);
    } catch (err) {
      console.error(err);
      setError('Failed to generate architectural brief. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setOutput(null);
    setBrief('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] selection:bg-[#141414] selection:text-white">
      <AnimatePresence mode="wait">
        {!output ? (
          <motion.div 
            key="input-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-4xl mx-auto pt-24 px-6 pb-12"
          >
            <div className="mb-12 text-center">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="inline-flex items-center justify-center w-20 h-20 bg-[#141414] text-white mb-6 shadow-[8px_8px_0px_0px_rgba(20,20,20,0.2)]"
              >
                <Compass className="w-10 h-10" />
              </motion.div>
              <h1 className="text-6xl font-black uppercase tracking-tighter mb-4 text-[#141414]">
                ARCHMIND
              </h1>
              <p className="text-xl font-serif italic text-gray-600">
                AI-native architectural design copilot.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative">
                <textarea
                  value={brief}
                  onChange={(e) => setBrief(e.target.value)}
                  placeholder="Describe your architectural intent (e.g., 'A sustainable 3-bedroom villa in Mallorca with a focus on passive cooling and local stone')..."
                  className="w-full h-64 p-8 bg-white border-2 border-[#141414] shadow-[8px_8px_0px_0px_rgba(20,20,20,1)] focus:outline-none focus:shadow-[12px_12px_0px_0px_rgba(20,20,20,1)] transition-all resize-none text-lg font-medium leading-relaxed"
                  disabled={loading}
                />
                <div className="absolute bottom-4 right-4 text-[10px] font-bold uppercase opacity-30">
                  ARCHITECTURAL BRIEF INPUT
                </div>
              </div>

              <div className="flex flex-col items-center gap-6">
                <button
                  type="submit"
                  disabled={loading || !brief.trim()}
                  className="group relative inline-flex items-center gap-3 px-12 py-5 bg-[#141414] text-white font-bold uppercase tracking-widest hover:bg-[#2a2a2a] disabled:opacity-50 disabled:cursor-not-allowed transition-all overflow-hidden"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Brief...
                    </>
                  ) : (
                    <>
                      Generate Copilot Output
                      <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-600 font-bold uppercase text-xs tracking-widest"
                  >
                    {error}
                  </motion.p>
                )}
              </div>
            </form>

            <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#141414]/10 pt-12">
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest">01. Intent</h4>
                <p className="text-sm opacity-60">Transform natural language into structured architectural logic.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest">02. Logic</h4>
                <p className="text-sm opacity-60">Automatic 2D planning, massing concepts, and normative analysis.</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest">03. Technical</h4>
                <p className="text-sm opacity-60">Materials, sustainability, and cost factors based on EU standards.</p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="output-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pb-20"
          >
            <div className="sticky top-0 z-50 bg-[#E4E3E0]/80 backdrop-blur-md border-b border-[#141414] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={reset}
                  className="p-2 hover:bg-[#141414] hover:text-white transition-colors border border-[#141414]"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-black uppercase tracking-tighter">ARCHMIND OUTPUT</h2>
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest opacity-50">
                AI-GENERATED ARCHITECTURAL PROPOSAL
              </div>
            </div>
            <ArchitecturalDashboard data={output} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
