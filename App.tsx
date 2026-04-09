import React, { useState } from 'react';
import IrTheory from './IrTheory';
import IrExercises from './IrExercises';
import { BookOpen, Brain } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'theory' | 'exercises'>('theory');

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Tabs */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] flex bg-white/80 backdrop-blur-xl p-2 rounded-full border-2 border-zinc-100 shadow-xl">
        <button
          onClick={() => setActiveTab('theory')}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${
            activeTab === 'theory' ? 'bg-blue-600 text-white shadow-lg' : 'text-zinc-400 hover:text-blue-600'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          Տեսություն
        </button>
        <button
          onClick={() => setActiveTab('exercises')}
          className={`flex items-center gap-2 px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest transition-all ${
            activeTab === 'exercises' ? 'bg-cyan-500 text-white shadow-lg' : 'text-zinc-400 hover:text-cyan-500'
          }`}
        >
          <Brain className="w-4 h-4" />
          20 Վարժություն
        </button>
      </div>

      {/* Content Area */}
      <main>
        {activeTab === 'theory' && <IrTheory />}
        {activeTab === 'exercises' && <IrExercises />}
      </main>
    </div>
  );
}
