import React from 'react';
import { Time, Aspect, Voice } from '../types';
import { COLOR_MAP } from '../constants';
import { ArrowRight } from 'lucide-react';

interface Props {
  time: Time;
  aspect: Aspect;
  voice: Voice;
  setTime: (t: Time) => void;
  setAspect: (a: Aspect) => void;
  setVoice: (v: Voice) => void;
}

const TIME_RULES = {
  [Time.Present]: {
    rule: "Biến thành V(1) (Hiện tại)",
    items: [
      "Gặp 'To Be' → am/is/are",
      "Gặp 'Have' → have/has",
      "Gặp V thường → V(s/es)"
    ]
  },
  [Time.Past]: {
    rule: "Lùi về V(2)/ed (Quá khứ)",
    items: [
      "Gặp 'To Be' → was/were",
      "Gặp 'Have' → had",
      "Gặp V thường → V-ed/V2"
    ]
  },
  [Time.Future]: {
    rule: "Thêm 'Will' + V_nguyên_thể",
    items: [
      "Gặp 'To Be' → will be",
      "Gặp 'Have' → will have",
      "Gặp V thường → will V"
    ]
  }
};

const Controls: React.FC<Props> = ({ time, aspect, voice, setTime, setAspect, setVoice }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      
      {/* A: TIME */}
      <div className="lg:col-span-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-700">A: Thời gian (Time)</h3>
          <span className={`text-xs font-bold px-2 py-0.5 rounded ${COLOR_MAP.A}`}>x3</span>
        </div>
        <div className="flex flex-col gap-2">
          {Object.values(Time).map((t) => (
            <button
              key={t}
              onClick={() => setTime(t)}
              className={`p-3 rounded-lg text-left border transition-all duration-200 flex items-center justify-between
                ${time === t 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md transform scale-[1.02]' 
                  : 'bg-white hover:bg-blue-50 border-slate-200 text-slate-600'}`}
            >
              <span className="font-medium">{t}</span>
              {time === t && <div className="w-2 h-2 rounded-full bg-white"></div>}
            </button>
          ))}
        </div>

        {/* Dynamic Operator Info */}
        <div className="mt-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
          <div className="text-xs font-bold text-blue-500 uppercase mb-1">Quy tắc Operator ({time}):</div>
          <div className="font-bold text-blue-800 text-sm mb-2">{TIME_RULES[time].rule}</div>
          <ul className="space-y-1">
            {TIME_RULES[time].items.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-600 flex items-center gap-1.5">
                 <ArrowRight className="w-3 h-3 text-blue-400" />
                 {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* B: ASPECT */}
      <div className="lg:col-span-5 space-y-3">
         <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-700">B: Dạng (Aspect)</h3>
          <span className={`text-xs font-bold px-2 py-0.5 rounded ${COLOR_MAP.B}`}>x4</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {Object.values(Aspect).map((a) => (
            <button
              key={a}
              onClick={() => setAspect(a)}
              className={`p-3 rounded-lg text-left border transition-all duration-200 flex flex-col justify-center h-full
                ${aspect === a 
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md transform scale-[1.02]' 
                  : 'bg-white hover:bg-emerald-50 border-slate-200 text-slate-600'}`}
            >
              <span className="font-medium leading-tight">{a}</span>
              <span className={`text-xs mt-1 ${aspect === a ? 'text-emerald-100' : 'text-emerald-600'}`}>
                {a === Aspect.Simple ? '(V)' : 
                 a === Aspect.Continuous ? '(be + V-ing)' : 
                 a === Aspect.Perfect ? '(have + PII)' : '(have + been + V-ing)'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* C+D: VOICE */}
      <div className="lg:col-span-3 space-y-3">
         <div className="flex items-center justify-between">
          <h3 className="font-bold text-slate-700">C+D: Thể (Voice)</h3>
          <span className={`text-xs font-bold px-2 py-0.5 rounded ${COLOR_MAP.C}`}>x2</span>
        </div>
        <div className="flex flex-col gap-2 h-full">
          {Object.values(Voice).map((v) => (
            <button
              key={v}
              onClick={() => setVoice(v)}
              className={`flex-1 p-3 rounded-lg border transition-all duration-200 flex items-center justify-center gap-2
                ${voice === v 
                  ? (v === Voice.Active ? 'bg-purple-600 border-purple-600' : 'bg-orange-600 border-orange-600') + ' text-white shadow-md' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              <span className="font-bold">{v}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Controls;