import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  MapPin, 
  Calendar, 
  Star, 
  Sparkles, 
  Info,
  ArrowRight,
  Plane,
  Train,
  Car
} from 'lucide-react';

export default function IrTheory() {
  const conjugations = [
    { person: "Yo", full: "voy", hy: "Ես գնում եմ" },
    { person: "Tú", full: "vas", hy: "Դու գնում ես" },
    { person: "Él/Ella/Ud.", full: "va", hy: "Նա գնում է" },
    { person: "Nosotros", full: "vamos", hy: "Մենք գնում ենք" },
    { person: "Vosotros", full: "vais", hy: "Դուք գնում եք" },
    { person: "Ellos/Ellas/Uds.", full: "van", hy: "Նրանք գնում են" },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans p-4 md:p-8 overflow-x-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 to-transparent" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="inline-block p-6 bg-blue-600 rounded-[2.5rem] shadow-xl border-4 border-yellow-400 mb-8">
            <Plane className="w-16 h-16 text-white" />
          </div>
          <h1 className="text-7xl font-black uppercase tracking-tighter text-blue-600 italic mb-2">
            Verbo <span className="text-cyan-500">IR</span>
          </h1>
          <p className="text-2xl text-zinc-400 font-bold italic">
            Գնալ — Անկանոն Բայ
          </p>
        </motion.header>

        {/* Conjugation Section */}
        <motion.section 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-zinc-900 rounded-[4rem] p-12 text-white shadow-2xl border-4 border-blue-600 mb-16 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Sparkles className="w-48 h-48" />
          </div>
          
          <h2 className="text-4xl font-black uppercase mb-8 flex items-center gap-4">
            <Star className="w-10 h-10 text-yellow-400 fill-current" />
            ԽՈՆԱՐՀՈՒՄ (CONJUGACIÓN)
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {conjugations.map((conj, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10 flex flex-col items-center text-center group hover:bg-white/10 transition-all">
                <span className="text-xs font-black text-blue-400 uppercase tracking-widest mb-2">{conj.person}</span>
                <p className="text-5xl font-black text-white mb-2 italic">{conj.full}</p>
                <p className="text-sm font-bold text-zinc-400 italic">{conj.hy}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Usage Rules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Rule 1: Destination */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[4rem] border-4 border-blue-100 p-12 shadow-xl"
          >
            <div className="w-16 h-16 bg-blue-50 rounded-3xl flex items-center justify-center mb-6 border-2 border-blue-100">
              <MapPin className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-3xl font-black text-zinc-800 uppercase mb-4 tracking-tighter">ՈՒՂՂՈՒԹՅՈՒՆ (IR + A)</h3>
            <p className="text-xl text-zinc-500 font-medium italic mb-8 leading-relaxed">
              Երբ գնում ենք ինչ-որ տեղ, օգտագործում ենք <span className="text-blue-600 font-black">A</span> նախդիրը:
            </p>
            <div className="space-y-4">
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <p className="text-2xl font-black text-zinc-800">Voy <span className="text-blue-600">a</span> la escuela.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Գնում եմ դպրոց:</p>
              </div>
              <div className="p-6 bg-blue-600 rounded-3xl border-4 border-yellow-400 text-white">
                <p className="text-xs font-black uppercase tracking-widest mb-1">ԿԱՐԵՎՈՐ ԿԱՆՈՆ</p>
                <p className="text-2xl font-black">A + EL = <span className="text-yellow-400 underline">AL</span></p>
                <p className="text-lg italic opacity-80 mt-2">Voy <span className="text-yellow-400">al</span> cine (ոչ թե a el cine):</p>
              </div>
            </div>
          </motion.div>

          {/* Rule 2: Future */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-[4rem] border-4 border-cyan-100 p-12 shadow-xl"
          >
            <div className="w-16 h-16 bg-cyan-50 rounded-3xl flex items-center justify-center mb-6 border-2 border-cyan-100">
              <Calendar className="w-8 h-8 text-cyan-500" />
            </div>
            <h3 className="text-3xl font-black text-zinc-800 uppercase mb-4 tracking-tighter">ԱՊԱՌՆԻ ԺԱՄԱՆԱԿ</h3>
            <p className="text-xl text-zinc-500 font-medium italic mb-8 leading-relaxed">
              <span className="text-cyan-500 font-black">IR + A + INFINITIVO</span> կառույցը օգտագործվում է ապագա գործողությունների համար:
            </p>
            <div className="space-y-4">
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <p className="text-2xl font-black text-zinc-800">Voy <span className="text-cyan-500">a comer</span>.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Պատրաստվում եմ ուտել (կուտեմ):</p>
              </div>
              <div className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100">
                <p className="text-2xl font-black text-zinc-800">Vamos <span className="text-cyan-500">a jugar</span>.</p>
                <p className="text-sm font-bold text-zinc-400 italic">Գնում ենք խաղալու:</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Summary Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-600 rounded-[4rem] p-12 text-white text-center shadow-2xl border-4 border-yellow-400"
        >
          <Info className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h3 className="text-4xl font-black uppercase mb-4 tracking-tighter">Հիշի՛ր</h3>
          <p className="text-2xl font-medium italic opacity-90 max-w-2xl mx-auto">
            IR բայը ամենակարևոր բայերից մեկն է: Այն անկանոն է, այսինքն՝ չի հետևում սովորական կանոններին: Սովորի՛ր այն անգիր:
          </p>
        </motion.div>

        {/* Footer */}
        <footer className="mt-20 text-center pb-12">
          <div className="inline-flex items-center gap-3 bg-zinc-100 px-8 py-3 rounded-full border border-zinc-200">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">
              Gramática Española: Verbo IR v1.0
            </span>
          </div>
        </footer>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { 
          font-family: 'Inter', sans-serif; 
          background: #ffffff;
        }
      `}} />
    </div>
  );
}
