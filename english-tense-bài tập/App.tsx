import React, { useState, useEffect } from 'react';
import { Time, Aspect, Voice, TenseResult } from './types';
import { APP_TITLE, APP_SUBTITLE, COMPONENT_INFO, calculateTense } from './constants';
import Controls from './components/Controls';
import MathVisualizer from './components/MathVisualizer';
import PracticeSection from './components/PracticeSection';
import { Info, ChevronDown, ChevronUp } from 'lucide-react';

const App: React.FC = () => {
  const [time, setTime] = useState<Time>(Time.Present);
  const [aspect, setAspect] = useState<Aspect>(Aspect.Continuous);
  const [voice, setVoice] = useState<Voice>(Voice.Active);
  const [result, setResult] = useState<TenseResult | null>(null);
  const [activeCard, setActiveCard] = useState<string | null>(null);

  useEffect(() => {
    setResult(calculateTense(time, aspect, voice));
  }, [time, aspect, voice]);

  const toggleCard = (id: string) => {
    setActiveCard(activeCard === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 md:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
                {APP_TITLE}
              </h1>
              <p className="text-slate-500 font-medium mt-1">
                {APP_SUBTITLE}
              </p>
            </div>
            <a 
              href="#" 
              className="text-xs font-semibold bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full self-start md:self-center"
            >
              v1.1 • Interactive Math Model
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-16">
        
        {/* Concept Cards - Interactive */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-5 h-5 text-slate-400" />
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">
              Nguyên lý hoạt động (Nhấn vào để xem chi tiết)
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPONENT_INFO.map((item) => (
              <div 
                key={item.id} 
                onClick={() => toggleCard(item.id)}
                className={`
                  cursor-pointer rounded-xl border transition-all duration-300
                  ${activeCard === item.id 
                    ? `bg-${item.color}-50 border-${item.color}-200 shadow-md ring-2 ring-${item.color}-100` 
                    : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:-translate-y-0.5'}
                `}
              >
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 bg-${item.color}-100 text-${item.color}-600`}>
                      {item.icon}
                    </div>
                    {activeCard === item.id ? <ChevronUp className={`w-5 h-5 text-${item.color}-400`} /> : <ChevronDown className="w-5 h-5 text-slate-300" />}
                  </div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-500 mt-1">{item.desc}</p>
                  
                  {/* Expandable Detail Content */}
                  <div className={`
                    grid transition-[grid-template-rows] duration-300 ease-out
                    ${activeCard === item.id ? 'grid-rows-[1fr] mt-3 pt-3 border-t border-slate-200/50' : 'grid-rows-[0fr]'}
                  `}>
                    <div className="overflow-hidden">
                       <p className="text-sm font-medium text-slate-700 whitespace-pre-line leading-relaxed">
                         {item.details}
                       </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Builder */}
        <section className="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
          
          {/* Left: Controls (Inputs) */}
          <div className="xl:col-span-3 space-y-6">
             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <div className="mb-6 border-b border-slate-100 pb-4">
                   <h2 className="text-xl font-bold text-slate-800">Bộ chọn Công thức</h2>
                   <p className="text-slate-500 text-sm">Chọn các thành phần A, B, C, D để tạo thì.</p>
                </div>
                <Controls 
                  time={time} 
                  aspect={aspect} 
                  voice={voice}
                  setTime={setTime}
                  setAspect={setAspect}
                  setVoice={setVoice}
                />
             </div>

             {/* Formula Explanation Box */}
             <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl">
                <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Công thức tổng quát</h3>
                <div className="font-mono text-lg md:text-xl leading-relaxed">
                  <span className="text-blue-400 font-bold">({time})</span> + 
                  <span className="text-emerald-400 font-bold"> ({aspect})</span> + 
                  <span className={voice === Voice.Active ? "text-purple-400 font-bold" : "text-orange-400 font-bold"}> ({voice})</span>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-700 flex items-center justify-between">
                  <span className="text-sm text-slate-400">Tổng cộng 24 khả năng</span>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  </div>
                </div>
             </div>
          </div>

          {/* Right: Visualization (Output) */}
          <div className="xl:col-span-2 sticky top-28">
            {result && <MathVisualizer result={result} />}
          </div>

        </section>

        {/* NEW: Practice Section */}
        <section id="practice" className="pt-8 border-t border-slate-200">
          <PracticeSection />
        </section>

      </main>
    </div>
  );
};

export default App;