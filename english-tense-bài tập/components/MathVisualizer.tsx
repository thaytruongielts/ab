import React from 'react';
import { TenseResult } from '../types';
import { ArrowDown, Plus, Calculator, Info } from 'lucide-react';
import { COLOR_MAP } from '../constants';

interface Props {
  result: TenseResult;
}

const MathVisualizer: React.FC<Props> = ({ result }) => {

  // Helper to ensure high contrast and correct color mapping for cells
  const getCellStyles = (baseColorClass: string) => {
    // Extract color name from the existing string in constants.ts (e.g., 'text-blue-600...')
    const colorMatch = baseColorClass.match(/text-(\w+)-600/);
    const color = colorMatch ? colorMatch[1] : 'slate';
    
    // Return high-contrast set: Light BG + Strong Border + Dark Text
    return `bg-${color}-50 border-${color}-500 text-${color}-700 ring-1 ring-${color}-200 shadow-sm`;
  };

  return (
    <div className="space-y-6">
      {/* 1. The Math Table (Phép cộng dọc) */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-600" />
              Phép cộng E (The Algorithm)
            </h3>
            <p className="text-slate-500 text-xs md:text-sm mt-1">Cộng dọc và chia động từ theo cột</p>
          </div>
        </div>
        
        <div className="p-4 md:p-6 overflow-x-auto">
          <div className="min-w-[300px]">
            {/* Rows A, B, D */}
            <div className="space-y-2 mb-6">
              {result.matrix.map((row, idx) => (
                <div key={idx} className="grid grid-cols-12 items-center gap-2 md:gap-4">
                  <div className="col-span-4 md:col-span-3">
                    <span className={`text-xs font-bold uppercase px-2 py-1 rounded border ${row.color}`}>
                      {row.label.split(':')[0]}
                    </span>
                    <span className="hidden md:inline ml-2 text-xs text-slate-500 font-medium">
                      {row.label.split(':')[1]}
                    </span>
                  </div>
                  <div className="col-span-8 md:col-span-9 flex gap-2 md:gap-4">
                     {/* Render Cells */}
                     {row.cells.map((cell, cIdx) => (
                       <div key={cIdx} className={`
                          h-12 min-w-[80px] flex-1 flex items-center justify-center rounded-lg border-2 font-mono font-bold text-sm md:text-base transition-transform hover:scale-[1.02]
                          ${cell ? getCellStyles(row.color) : 'border-dashed border-slate-200 bg-slate-50/50'}
                       `}>
                         {cell}
                       </div>
                     ))}
                  </div>
                </div>
              ))}
            </div>

            {/* The Line */}
            <div className="h-1 bg-slate-200 w-full mb-6 rounded-full relative">
                <div className="absolute -right-2 -top-3 bg-white p-1">
                    <Plus className="w-4 h-4 text-slate-400" />
                </div>
            </div>

            {/* Result Row */}
            <div className="grid grid-cols-12 items-center gap-2 md:gap-4">
               <div className="col-span-4 md:col-span-3 flex flex-col justify-center">
                  <span className={`text-xs font-bold uppercase px-2 py-1 rounded border w-fit ${COLOR_MAP.Result}`}>
                     Kết quả (E)
                  </span>
               </div>
               <div className="col-span-8 md:col-span-9 flex gap-2 md:gap-4">
                  {result.resultRow.map((item, idx) => (
                    <div key={idx} className="h-14 min-w-[80px] flex-1 flex items-center justify-center rounded-xl bg-indigo-600 text-white font-bold font-mono shadow-md md:text-lg ring-4 ring-indigo-100">
                      {item}
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Intersection Explanations */}
        {result.intersections.length > 0 && (
          <div className="px-6 py-4 bg-indigo-50 border-t border-indigo-100">
            <h4 className="text-xs font-bold text-indigo-800 uppercase mb-3">Giải thích phép cộng & Giao thoa</h4>
            <div className="space-y-3">
              {result.intersections.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 text-sm">
                  <div className="mt-1 w-4 h-4 rounded-full bg-indigo-200 flex items-center justify-center text-[10px] font-bold text-indigo-700 shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <span className="font-bold text-indigo-900 mr-2">{item.title}:</span>
                    <span className="font-mono bg-white px-1 rounded border border-indigo-200 text-indigo-600 text-xs font-bold mr-2">
                      {item.formula}
                    </span>
                    <span className="text-indigo-800">{item.description}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 2. Final Formula & Example */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-xl p-6 text-center text-white">
          <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">Công thức hoàn chỉnh</h4>
          <div className="text-2xl md:text-3xl font-bold font-mono mb-6 tracking-tight">
            {result.finalFormula}
          </div>
          <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-6 py-3">
             <div className="text-xs text-slate-400 uppercase font-bold mb-1">Ví dụ mẫu</div>
             <div className="text-lg font-medium text-yellow-400">"{result.example}"</div>
          </div>
      </div>

      {/* 3. Conceptual Explanations (Accordion style static info) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
         <div className="bg-pink-50 border border-pink-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2 text-pink-700 font-bold text-sm uppercase">
               <Info className="w-4 h-4" />
               Quy tắc E (Logic)
            </div>
            <p className="text-sm text-pink-900 leading-relaxed">
               {result.conceptNotes.eDefinition}
            </p>
         </div>
         
         {result.conceptNotes.dInteraction ? (
            <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2 text-orange-700 font-bold text-sm uppercase">
                   <Info className="w-4 h-4" />
                   Tương tác Bị Động (D)
                </div>
                <p className="text-sm text-orange-900 leading-relaxed">
                   {result.conceptNotes.dInteraction}
                </p>
             </div>
         ) : (
            <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex items-center justify-center text-slate-400 text-sm italic">
               Không có yếu tố bị động (D) trong công thức này.
            </div>
         )}
      </div>
    </div>
  );
};

export default MathVisualizer;