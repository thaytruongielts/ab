import React, { useState } from 'react';
import { EXERCISE_DATA } from '../exercises';
import { Exercise } from '../types';
import { CheckCircle2, XCircle, ChevronDown, ChevronUp, Lightbulb, Calculator } from 'lucide-react';

const PracticeSection: React.FC = () => {
  const [openSection, setOpenSection] = useState<string | null>('part1');
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showExplanation, setShowExplanation] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const handleInputChange = (exId: number, value: string) => {
    setUserAnswers(prev => ({ ...prev, [exId]: value }));
  };

  const checkAnswer = (ex: Exercise) => {
    const userAns = (userAnswers[ex.id] || '').trim().toLowerCase();
    const correctAns = ex.answer.toLowerCase();
    // Simple check: includes key part or exact match
    // For fill-in, we might accept variations, but for now exact match or inclusion of core verb phrase
    return userAns === correctAns || (userAns && correctAns.includes(userAns) && userAns.length > 3);
  };

  const isCorrect = (exId: number) => {
    const ex = EXERCISE_DATA.flatMap(s => s.exercises).find(e => e.id === exId);
    if (!ex) return false;
    return checkAnswer(ex);
  };

  const revealExplanation = (exId: number) => {
    setShowExplanation(prev => ({ ...prev, [exId]: true }));
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-4 mb-8">
        <h2 className="text-2xl font-black text-slate-800 tracking-tight flex items-center gap-3">
          <Calculator className="w-8 h-8 text-indigo-600" />
          Khu vực Luyện Tập
        </h2>
        <p className="text-slate-500 mt-2">
          Áp dụng công thức (A+B)+C+D để giải 50 bài tập thực chiến.
        </p>
      </div>

      {EXERCISE_DATA.map((section) => (
        <div key={section.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <button
            onClick={() => toggleSection(section.id)}
            className="w-full flex items-center justify-between p-4 md:p-6 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
          >
            <div>
              <h3 className="font-bold text-lg text-slate-800">{section.title}</h3>
              <p className="text-sm text-slate-500 mt-1">{section.description}</p>
            </div>
            {openSection === section.id ? (
              <ChevronUp className="w-5 h-5 text-slate-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {openSection === section.id && (
            <div className="p-4 md:p-6 space-y-8 border-t border-slate-200">
              {section.exercises.map((ex) => (
                <div key={ex.id} className="bg-white rounded-lg border border-slate-100 shadow-sm p-4 md:p-5 transition-all hover:border-indigo-100 hover:shadow-md">
                  <div className="flex gap-3">
                    <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2 py-1 rounded h-fit shrink-0">
                      #{ex.id}
                    </span>
                    <div className="flex-1 space-y-4">
                      {/* Question */}
                      <div className="text-base font-medium text-slate-800 leading-relaxed">
                        {ex.question}
                      </div>

                      {/* Input Area */}
                      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                        {ex.options ? (
                          // Multiple Choice / Error Correction
                          <div className="flex flex-wrap gap-2">
                            {ex.options.length > 0 ? (
                                ex.options.map((opt) => (
                                <button
                                    key={opt}
                                    onClick={() => {
                                        handleInputChange(ex.id, opt.split('.')[0]); // Take 'A' from 'A. play'
                                        revealExplanation(ex.id);
                                    }}
                                    className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all
                                    ${userAnswers[ex.id] === opt.split('.')[0]
                                        ? (userAnswers[ex.id] === ex.answer 
                                            ? 'bg-emerald-100 text-emerald-700 border-emerald-300' 
                                            : 'bg-red-50 text-red-600 border-red-200')
                                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}
                                    `}
                                >
                                    {opt}
                                </button>
                                ))
                            ) : (
                                // Error correction special case (ABCD embedded in text, users usually just pick A B C D)
                                ['A', 'B', 'C', 'D'].map((opt) => (
                                    <button
                                        key={opt}
                                        onClick={() => {
                                            handleInputChange(ex.id, opt);
                                            revealExplanation(ex.id);
                                        }}
                                        className={`w-10 h-10 flex items-center justify-center rounded-full font-bold border transition-all
                                        ${userAnswers[ex.id] === opt
                                            ? (userAnswers[ex.id] === ex.answer 
                                                ? 'bg-emerald-100 text-emerald-700 border-emerald-300' 
                                                : 'bg-red-50 text-red-600 border-red-200')
                                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}
                                        `}
                                    >
                                        {opt}
                                    </button>
                                ))
                            )}
                          </div>
                        ) : (
                          // Fill in blank
                          <>
                            <input
                              type="text"
                              placeholder="Nhập đáp án..."
                              className={`flex-1 min-w-[200px] border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 transition-all
                                ${showExplanation[ex.id] 
                                  ? (isCorrect(ex.id) ? 'border-emerald-400 bg-emerald-50' : 'border-red-300 bg-red-50')
                                  : 'border-slate-300 focus:ring-indigo-200 focus:border-indigo-400'}
                              `}
                              value={userAnswers[ex.id] || ''}
                              onChange={(e) => handleInputChange(ex.id, e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') revealExplanation(ex.id);
                              }}
                            />
                            <button
                              onClick={() => revealExplanation(ex.id)}
                              className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors"
                            >
                              Kiểm tra
                            </button>
                          </>
                        )}
                      </div>

                      {/* Logic Explanation (The USP) */}
                      {showExplanation[ex.id] && (
                        <div className={`mt-4 rounded-lg p-4 border text-sm animate-in fade-in slide-in-from-top-2 duration-300
                          ${userAnswers[ex.id] === ex.answer || (ex.options && userAnswers[ex.id] === ex.answer) 
                             ? 'bg-emerald-50 border-emerald-100' 
                             : 'bg-slate-50 border-slate-200'}
                        `}>
                          <div className="flex items-center gap-2 mb-2 font-bold uppercase text-xs tracking-wider">
                             {userAnswers[ex.id] === ex.answer ? (
                               <span className="text-emerald-600 flex items-center gap-1"><CheckCircle2 className="w-4 h-4"/> Chính xác</span>
                             ) : (
                               <span className="text-slate-500 flex items-center gap-1"><Lightbulb className="w-4 h-4 text-yellow-500"/> Giải thích công thức</span>
                             )}
                          </div>
                          
                          <div className="grid gap-2">
                            {ex.explanation.stepA && (
                              <div className="flex gap-2">
                                <span className="font-bold text-blue-600 min-w-[60px]">Bước 1:</span>
                                <span className="text-slate-700">{ex.explanation.stepA}</span>
                              </div>
                            )}
                            {ex.explanation.stepB && (
                              <div className="flex gap-2">
                                <span className="font-bold text-emerald-600 min-w-[60px]">Bước 2:</span>
                                <span className="text-slate-700">{ex.explanation.stepB}</span>
                              </div>
                            )}
                            {ex.explanation.stepD && (
                              <div className="flex gap-2">
                                <span className="font-bold text-orange-600 min-w-[60px]">Bị động:</span>
                                <span className="text-slate-700">{ex.explanation.stepD}</span>
                              </div>
                            )}
                            {ex.explanation.stepE && (
                              <div className="flex gap-2 bg-white p-2 rounded border border-slate-100 mt-1">
                                <span className="font-bold text-pink-600 min-w-[60px]">Phép E:</span>
                                <span className="font-mono font-bold text-slate-800">{ex.explanation.stepE}</span>
                              </div>
                            )}
                            <div className="flex gap-2 mt-1 pt-2 border-t border-slate-200/50">
                                <span className="font-bold text-slate-900 min-w-[60px]">Đáp án:</span>
                                <span className="font-bold text-indigo-600 text-lg">{ex.explanation.result}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default PracticeSection;