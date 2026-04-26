import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Trophy, LayoutGrid, Zap, Trash2, Sparkles } from 'lucide-react';

const App = () => {
  const [numbers, setNumbers] = useState<number[]>([]);
  const [superNumber, setSuperNumber] = useState<number | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [name, setName] = useState('');
  const [history, setHistory] = useState<{date: string, nums: string}[]>([]);

  const startDrawing = () => {
    setIsDrawing(true);
    setNumbers([]); setSuperNumber(null);
    let temp: number[] = [];
    const interval = setInterval(() => {
      if (temp.length < 6) {
        const zufall = Math.floor(Math.random() * 49) + 1;
        if (!temp.includes(zufall)) {
          temp = [...temp, zufall].sort((a, b) => a - b);
          setNumbers(temp);
        }
      } else {
        clearInterval(interval);
        const sn = Math.floor(Math.random() * 10);
        setSuperNumber(sn);
        setIsDrawing(false);
        
        // DATUM UND ZEIT FORMATIERUNG
        const now = new Date();
        const dateStr = now.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: '2-digit' });
        const timeStr = now.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
        
        setHistory(prev => [{
          date: `${dateStr} | ${timeStr}`,
          nums: temp.join(' - ') + ` [S: ${sn}]`
        }, ...prev].slice(0, 8));
      }
    }, 450);
  };

  const generateLucky = () => {
    if (!name) return;
    const seed = Array.from(name).reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    const lucky: number[] = [];
    while (lucky.length < 6) {
      const zufall = (seed * (lucky.length + 3) * 17) % 49 + 1;
      if (!lucky.includes(zufall)) lucky.push(zufall);
    }
    setNumbers(lucky.sort((a, b) => a - b));
    setSuperNumber(seed % 10);
    setName(''); 
  };

  const clearHistory = () => {
    if (window.confirm("Verlauf leeren?")) setHistory([]);
  };

  return (
    <div className="relative min-h-screen bg-[#07051a] text-white p-6 md:p-12 font-sans overflow-hidden">
      
      <div className="glow-mesh">
        <div className="glow-sphere"></div>
        <div className="glow-sphere sphere-2"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-12">
        
        <header className="flex flex-col md:flex-row justify-between items-end border-b-2 border-white/30 pb-10 gap-6 shadow-[0_4px_20px_rgba(255,255,255,0.05)]">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-2 text-accent font-mono text-[10px] uppercase tracking-[0.3em]">
                <Zap size={10} /> <span>Fortune Protocol 2.6</span>
            </div>
            <h1 className="text-6xl font-bold uppercase tracking-tighter leading-none mt-2">
              Lotto <br /> <span className="text-accent drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">Vision</span>
            </h1>
          </motion.div>
          
          <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto items-center">
            <input 
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Dein Name für Glück"
              className="bg-white/10 border border-white/20 rounded-full px-6 py-3 outline-none focus:border-accent transition-all text-sm w-full md:w-60 backdrop-blur-md"
            />
            <div className='flex gap-2 w-full md:w-auto'>
                <motion.button 
                  onClick={generateLucky}
                  disabled={!name}
                  animate={name.length > 0 ? { 
                    boxShadow: ["0 0 0px rgba(168,85,247,0)", "0 0 20px rgba(168,85,247,0.5)", "0 0 0px rgba(168,85,247,0)"],
                  } : {}}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className={`w-1/2 md:w-auto px-6 py-3 border rounded-full text-xs font-bold uppercase transition-all flex items-center justify-center gap-2
                    ${name.length > 0 ? 'border-accent text-accent bg-accent/10' : 'border-white/10 text-white/20 cursor-not-allowed'}`}
                >
                  <Sparkles size={12} className={name.length > 0 ? "animate-pulse" : ""} />
                  Glückszahlen
                </motion.button>

                <button 
                  onClick={startDrawing} 
                  disabled={isDrawing} 
                  className="w-1/2 md:w-auto px-8 py-3 bg-accent text-black rounded-full text-xs font-bold uppercase hover:scale-105 transition-all shadow-[0_0_40px_rgba(168,85,247,0.6)] disabled:opacity-30"
                >
                  {isDrawing ? "Ziehung..." : "Jetzt Ziehen"}
                </button>
            </div>
          </div>
        </header>

        <main className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-3 bg-white/5 backdrop-blur-2xl rounded-[2.5rem] border border-white/20 p-10 flex flex-wrap justify-center items-center gap-5 min-h-[350px] shadow-2xl relative overflow-hidden">
             <AnimatePresence>
               {numbers.map((n, i) => (
                 <motion.div
                   key={`${n}-${i}`}
                   initial={{ scale: 0, rotate: -15 }}
                   animate={{ scale: 1, rotate: 0 }}
                   className="w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-accent/40 flex items-center justify-center text-4xl font-bold bg-accent/5 text-accent shadow-[0_0_20px_rgba(168,85,247,0.2)]"
                 >
                   {n}
                 </motion.div>
               ))}
               
               {superNumber !== null && (
                 <motion.div 
                   initial={{ y: 50, scale: 0.5, opacity: 0 }} 
                   animate={{ y: 0, scale: 1, opacity: 1 }} 
                   className="w-20 h-20 md:w-28 md:h-28 rounded-full flex items-center justify-center text-4xl font-extrabold shadow-[0_0_40px_rgba(168,85,247,0.6)] relative overflow-hidden border-2 border-white/20"
                   style={{ 
                     background: 'linear-gradient(135deg, #a855f7 0%, #6366f1 100%)',
                     color: 'white'
                   }}
                 >
                   <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div>
                   <span className="absolute -top-10 text-[10px] font-black uppercase text-accent tracking-[0.3em] drop-shadow-md">Superzahl</span>
                   <span className="relative z-10">{superNumber}</span>
                 </motion.div>
               )}
             </AnimatePresence>
             {numbers.length === 0 && !isDrawing && <div className="text-white/5 uppercase font-black tracking-[0.8em] text-4xl">Ready</div>}
          </div>

          <aside className="bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-white/20 p-8 shadow-xl flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2 text-white/60">
                <History size={14} className="text-accent" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Verlauf</span>
              </div>
              {history.length > 0 && (
                <button onClick={clearHistory} className="text-white/30 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              )}
            </div>
            <div className="space-y-6">
              {history.map((h, i) => (
                <div key={i} className="border-b border-white/10 pb-4 last:border-0 font-mono">
                  {/* ANZEIGE DATUM | UHRZEIT */}
                  <div className="text-[9px] text-white/50 mb-1 uppercase tracking-tighter">{h.date} Uhr</div>
                  <div className="text-accent font-bold text-xs">{h.nums}</div>
                </div>
              ))}
              {history.length === 0 && <div className="text-[10px] text-white/20 italic text-center py-10">Keine Ziehungen</div>}
            </div>
          </aside>
        </main>

        <footer className="flex flex-col md:flex-row justify-center items-center gap-12 text-white font-bold uppercase tracking-[0.4em] pt-12 border-t-2 border-white/30">
          <div className="flex items-center gap-3"><Trophy size={16} className="text-accent"/> <span>Vision Algorithm</span></div>
          <div className="flex items-center gap-3"><LayoutGrid size={16} className="text-accent"/> <span>Selection 2025</span></div>
        </footer>
      </div>
    </div>
  );
};

export default App;