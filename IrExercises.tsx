import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Trophy, 
  Star, 
  Sparkles,
  Brain,
  MapPin,
  Calendar,
  Lightbulb
} from 'lucide-react';

// --- Types ---
interface Exercise {
  id: number;
  sentence: string;
  correct: string;
  options: string[];
  hyTranslation: string;
  type: 'destination' | 'future';
}

// --- Data ---
const EXERCISES: Exercise[] = [
  { id: 1, sentence: "Yo ___ a la escuela.", correct: "voy", options: ["voy", "vas", "va"], hyTranslation: "Ես գնում եմ դպրոց:", type: 'destination' },
  { id: 2, sentence: "Tú ___ a comer pizza.", correct: "vas", options: ["voy", "vas", "va"], hyTranslation: "Դու պատրաստվում ես պիցցա ուտել:", type: 'future' },
  { id: 3, sentence: "Nosotros ___ al parque.", correct: "vamos", options: ["vamos", "vais", "van"], hyTranslation: "Մենք գնում ենք այգի:", type: 'destination' },
  { id: 4, sentence: "Ellos ___ a jugar fútbol.", correct: "van", options: ["vamos", "vais", "van"], hyTranslation: "Նրանք պատրաստվում են ֆուտբոլ խաղալ:", type: 'future' },
  { id: 5, sentence: "Ella ___ a la tienda.", correct: "va", options: ["voy", "vas", "va"], hyTranslation: "Նա գնում է խանութ:", type: 'destination' },
  { id: 6, sentence: "Vosotros ___ a Madrid.", correct: "vais", options: ["vamos", "vais", "van"], hyTranslation: "Դուք գնում եք Մադրիդ:", type: 'destination' },
  { id: 7, sentence: "Usted ___ a leer un libro.", correct: "va", options: ["voy", "vas", "va"], hyTranslation: "Դուք պատրաստվում եք գիրք կարդալ:", type: 'future' },
  { id: 8, sentence: "Yo ___ a estudiar español.", correct: "voy", options: ["voy", "vas", "va"], hyTranslation: "Ես պատրաստվում եմ իսպաներեն սովորել:", type: 'future' },
  { id: 9, sentence: "Tú ___ al cine.", correct: "vas", options: ["voy", "vas", "va"], hyTranslation: "Դու գնում ես կինո:", type: 'destination' },
  { id: 10, sentence: "Nosotros ___ a bailar.", correct: "vamos", options: ["vamos", "vais", "van"], hyTranslation: "Մենք պատրաստվում ենք պարել:", type: 'future' },
  { id: 11, sentence: "Ellas ___ a la playa.", correct: "van", options: ["vamos", "vais", "van"], hyTranslation: "Նրանք գնում են լողափ:", type: 'destination' },
  { id: 12, sentence: "Él ___ a trabajar.", correct: "va", options: ["voy", "vas", "va"], hyTranslation: "Նա գնում է աշխատելու:", type: 'future' },
  { id: 13, sentence: "Vosotros ___ a cantar.", correct: "vais", options: ["vamos", "vais", "van"], hyTranslation: "Դուք պատրաստվում եք երգել:", type: 'future' },
  { id: 14, sentence: "Yo ___ al gimnasio.", correct: "voy", options: ["voy", "vas", "va"], hyTranslation: "Ես գնում եմ մարզասրահ:", type: 'destination' },
  { id: 15, sentence: "Tú ___ a viajar.", correct: "vas", options: ["voy", "vas", "va"], hyTranslation: "Դու պատրաստվում ես ճամփորդել:", type: 'future' },
  { id: 16, sentence: "Nosotros ___ a la biblioteca.", correct: "vamos", options: ["vamos", "vais", "van"], hyTranslation: "Մենք գնում ենք գրադարան:", type: 'destination' },
  { id: 17, sentence: "Ustedes ___ a dormir.", correct: "van", options: ["vamos", "vais", "van"], hyTranslation: "Դուք պատրաստվում եք քնել:", type: 'future' },
  { id: 18, sentence: "Ella ___ al restaurante.", correct: "va", options: ["voy", "vas", "va"], hyTranslation: "Նա գնում է ռեստորան:", type: 'destination' },
  { id: 19, sentence: "Él ___ a comprar pan.", correct: "va", options: ["voy", "vas", "va"], hyTranslation: "Նա պատրաստվում է հաց գնել:", type: 'future' },
  { id: 20, sentence: "Vosotros ___ al museo.", correct: "vais", options: ["vamos", "vais", "van"], hyTranslation: "Դուք գնում եք թանգարան:", type: 'destination' }
];

export default function IrExercises() {
  const [step, setStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentEx = EXERCISES[step];

  const handleAnswer = (option: string) => {
    if (feedback) return;
    
    setSelectedOption(option);
    const isCorrect = option === currentEx.correct;
    if (isCorrect) {
      setFeedback('correct');
      setScore(s => s + 1);
    } else {
      setFeedback('wrong');
    }

    setTimeout(() => {
      if (step < EXERCISES.length - 1) {
        setStep(s => s + 1);
        setSelectedOption(null);
        setFeedback(null);
      } else {
        setIsFinished(true);
      }
    }, 2000);
  };

  const restart = () => {
    setStep(0);
    setSelectedOption(null);
    setScore(0);
    setFeedback(null);
    setIsFinished(false);
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-blue-500/5 to-transparent" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl w-full relative z-10">
        {!isFinished ? (
          <motion.div 
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Header / Progress */}
            <div className="flex justify-between items-center bg-white/80 backdrop-blur-md p-6 rounded-[2.5rem] border-2 border-zinc-100 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg border-2 border-yellow-400">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-black text-[10px] text-zinc-400 uppercase tracking-widest leading-none mb-1">ՄԻԱՎՈՐ</p>
                  <p className="text-2xl font-black text-blue-600">{score}</p>
                </div>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-cyan-500/10 px-6 py-2 rounded-full font-black text-cyan-600 text-[10px] uppercase tracking-[0.2em] border border-cyan-500/20 mb-2">
                  ՎԱՐԺՈՒԹՅՈՒՆ {step + 1} / {EXERCISES.length}
                </div>
                <div className="w-48 h-2 bg-zinc-100 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((step + 1) / EXERCISES.length) * 100}%` }}
                  />
                </div>
              </div>
              <div className="w-12 h-12 bg-zinc-50 rounded-2xl flex items-center justify-center border border-zinc-100">
                <Lightbulb className="w-6 h-6 text-yellow-400" />
              </div>
            </div>

            {/* Exercise Arena */}
            <div className="bg-white/80 backdrop-blur-2xl rounded-[4rem] p-12 shadow-2xl border-4 border-zinc-50 text-center min-h-[500px] flex flex-col justify-center relative">
              <div className="absolute top-6 left-1/2 -translate-x-1/2 flex items-center gap-3">
                <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-100">
                  {currentEx.type === 'destination' ? <MapPin className="w-8 h-8 text-blue-600" /> : <Calendar className="w-8 h-8 text-cyan-500" />}
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">TIPO</p>
                  <p className="text-xl font-black text-zinc-800 uppercase">{currentEx.type === 'destination' ? 'LUGAR' : 'FUTURO'}</p>
                </div>
              </div>

              <div className="mt-12">
                <h3 className="text-5xl md:text-6xl font-black text-zinc-800 mb-6 leading-tight tracking-tight italic">
                  {currentEx.sentence.replace("___", selectedOption || "___")}
                </h3>
                <p className="text-2xl text-zinc-400 font-bold italic mb-12">
                  {currentEx.hyTranslation}
                </p>
              </div>

              {/* Options Area */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {currentEx.options.map((option, i) => (
                  <button
                    key={i}
                    disabled={!!feedback}
                    onClick={() => handleAnswer(option)}
                    className={`py-8 px-6 rounded-[2.5rem] border-4 transition-all text-3xl font-black shadow-xl ${
                      selectedOption === option
                        ? feedback === 'correct'
                          ? 'bg-emerald-500 border-white text-white scale-105'
                          : 'bg-red-500 border-white text-white scale-105'
                        : feedback && option === currentEx.correct
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-700'
                        : 'bg-white border-zinc-100 text-zinc-800 hover:border-blue-500 hover:text-blue-600'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {/* Feedback Overlay */}
              <AnimatePresence>
                {feedback && (
                  <motion.div 
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                  >
                    <div className={`p-12 rounded-full shadow-2xl border-8 border-white ${feedback === 'correct' ? 'bg-emerald-500' : 'bg-red-500'}`}>
                      {feedback === 'correct' ? <CheckCircle2 className="w-24 h-24 text-white" /> : <XCircle className="w-24 h-24 text-white" />}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="finish"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white/80 backdrop-blur-2xl p-16 rounded-[5rem] border-4 border-zinc-100 shadow-2xl max-w-3xl mx-auto relative"
          >
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 bg-yellow-400 p-12 rounded-[3.5rem] border-8 border-white shadow-2xl rotate-12">
              <Trophy className="w-24 h-24 text-white" />
            </div>

            <h2 className="text-7xl font-black uppercase italic mb-12 mt-16 tracking-tighter text-blue-600 drop-shadow-sm">
              ԱՐԴՅՈՒՆՔ
            </h2>

            <div className="bg-zinc-50 p-16 rounded-[4rem] border-4 border-blue-600/10 shadow-inner mb-16">
              <p className="text-blue-600 font-black text-3xl mb-4 uppercase italic tracking-widest">ՎԵՐՋՆԱԿԱՆ ՄԻԱՎՈՐ</p>
              <p className="text-9xl font-black text-zinc-800 drop-shadow-sm">{score} / {EXERCISES.length}</p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-12"
              >
                {score >= 15 ? (
                  <div className="space-y-4">
                    <p className="text-6xl font-black text-emerald-500 uppercase italic tracking-tighter">МОЛОДЕЦ!</p>
                    <p className="text-xl font-bold text-zinc-400 italic">Դու հիանալի տիրապետում ես IR բային:</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-6xl font-black text-red-500 uppercase italic tracking-tighter">ԱՓՏ ԲԱՑ</p>
                    <p className="text-xl font-bold text-zinc-400 italic">Պետք է ավելի շատ մարզվել:</p>
                  </div>
                )}
              </motion.div>
            </div>

            <button 
              onClick={restart}
              className="w-full py-10 bg-blue-600 text-white rounded-full font-black text-4xl uppercase tracking-widest hover:bg-blue-500 transition-all shadow-[0_20px_40px_rgba(37,99,235,0.3)] border-4 border-yellow-400 flex items-center justify-center gap-6"
            >
              <RotateCcw className="w-12 h-12" />
              ՆՈՐԻՑ ՓՈՐՁԵԼ
            </button>
            
            <div className="mt-16 flex justify-center gap-8">
              <Sparkles className="text-yellow-400 w-12 h-12" />
              <Star className="text-blue-500 w-12 h-12 fill-current" />
              <Sparkles className="text-cyan-500 w-12 h-12" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/80 backdrop-blur-md px-8 py-3 rounded-full border border-zinc-100 shadow-sm">
        <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-400">
          IR MASTER v1.0
        </span>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { 
          font-family: 'Inter', sans-serif; 
          background: #ffffff;
          overflow-x: hidden;
        }
      `}} />
    </div>
  );
}
