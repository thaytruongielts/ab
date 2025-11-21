import React from 'react';
import { Time, Aspect, Voice, TenseResult, MathRow, IntersectionExplanation } from './types';
import { Clock, Activity, Users, Zap } from 'lucide-react';

export const APP_TITLE = "Công thức (A+B)+(C+D)+E";
export const APP_SUBTITLE = "Làm chủ 24 thì tiếng Anh bằng tư duy toán học";

export const COLOR_MAP = {
  A: 'text-blue-600 bg-blue-50 border-blue-200',
  B: 'text-emerald-600 bg-emerald-50 border-emerald-200',
  C: 'text-purple-600 bg-purple-50 border-purple-200',
  D: 'text-orange-600 bg-orange-50 border-orange-200',
  E: 'text-pink-600 bg-pink-50 border-pink-200',
  Result: 'text-indigo-700 bg-indigo-100 border-indigo-300'
};

export const COMPONENT_INFO = [
  {
    id: 'A',
    title: 'A: Thời gian (Operator)',
    desc: '3 Mốc chính: Quá khứ, Hiện tại, Tương lai',
    details: 'A là "Người vận hành" (Operator).\nNhiệm vụ: Biến đổi động từ đầu tiên đứng ngay sau nó theo trục thời gian.\n\nTrục thời gian:\nPast (Quá khứ) <─── Present (Hiện tại) ───> Future (Tương lai)\n\n(Xem chi tiết quy tắc biến đổi ở phần chọn "A: Thời gian" bên dưới)',
    icon: <Clock className="w-5 h-5" />,
    color: 'blue'
  },
  {
    id: 'B',
    title: 'B: Dạng (Aspect)',
    desc: '4 Mốc: Đơn, Tiếp diễn, Hoàn thành...',
    details: '1. Simple (Đơn): V\n2. Continuous (Tiếp diễn): Be + V-ing\n3. Perfect (Hoàn thành): Have + PII\n4. Perfect Continuous: Have + been + V-ing',
    icon: <Activity className="w-5 h-5" />,
    color: 'emerald'
  },
  {
    id: 'CD',
    title: 'C+D: Thể (Voice)',
    desc: 'Chủ động vs Bị động (Be + PII)',
    details: 'C (Active): Chủ ngữ thực hiện hành động.\nD (Passive): Chủ ngữ chịu hành động -> Luôn thêm cụm (Be + PII) vào cuối công thức.',
    icon: <Users className="w-5 h-5" />,
    color: 'purple'
  },
  {
    id: 'E',
    title: 'E: Phép cộng (Logic)',
    desc: 'Thuật toán cộng dọc & Nhóm',
    details: 'Quy tắc:\n1. Viết các thành phần theo hàng dọc.\n2. Operator A (Thời gian) tác động lên từ đầu tiên.\n3. Đuôi thằng trên tác động đầu thằng dưới (Giao thoa).',
    icon: <Zap className="w-5 h-5" />,
    color: 'pink'
  }
];

// --- Helpers for Step 2 (Conjugation) ---

const conjugateBe = (time: Time): string => {
  switch (time) {
    case Time.Past: return 'was/were';
    case Time.Present: return 'am/is/are';
    case Time.Future: return 'will be';
  }
};

const conjugateHave = (time: Time): string => {
  switch (time) {
    case Time.Past: return 'had';
    case Time.Present: return 'have/has';
    case Time.Future: return 'will have';
  }
};

const conjugateMainVerb = (time: Time): string => {
  switch (time) {
    case Time.Past: return 'V-ed/V2';
    case Time.Present: return 'V(s/es)';
    case Time.Future: return 'will + V';
  }
};

export const calculateTense = (time: Time, aspect: Aspect, voice: Voice): TenseResult => {
  const matrix: MathRow[] = [];
  const intersections: IntersectionExplanation[] = [];
  let resultRow: string[] = [];
  let finalFormula = '';
  let example = '';
  
  // --- DEFINITIONS ---
  // E definition is constant
  const eDefinition = "E là 'Phép Toán Cộng Đại Số' (Quy tắc nhóm và chia). E hoạt động dựa trên quy tắc: Các thành phần đứng cạnh nhau theo chiều dọc sẽ tác động lên nhau (Đuôi thằng trên + Đầu thằng dưới = Biến thể mới).";
  
  let dInteraction = undefined;
  if (voice === Voice.Passive) {
    dInteraction = "Khi thêm D (Bị động), ta thực hiện phép cộng dọc. Đuôi của Dạng (B) sẽ quy định hình thái của động từ 'Be' trong D. (Ví dụ: V-ing + Be = Being; PII + Be = Been).";
  }

  // --- LOGIC ENGINE (VERTICAL ADDITION) ---

  // Row A: Time is always the first influence
  matrix.push({
    label: `A: Operator (${time})`,
    color: COLOR_MAP.A,
    cells: [time, '', '', ''] // Placeholder cells, will be filled based on depth
  });

  if (voice === Voice.Active) {
    // --- ACTIVE VOICE LOGIC ---
    
    if (aspect === Aspect.Simple) {
      // Simple Active is unique: A + V directly
      matrix.push({
        label: 'B: Dạng (Đơn/Simple)',
        color: COLOR_MAP.B,
        cells: ['(V)', '', '', '']
      });
      
      const res = conjugateMainVerb(time);
      resultRow = [res];
      finalFormula = `S + ${res}`;

      intersections.push({
        title: 'Operator A + V',
        formula: `${time} + V => ${res}`,
        description: `Operator A (${time}) tác động trực tiếp lên động từ chính.`
      });

    } else if (aspect === Aspect.Continuous) {
      // A + (Be + Ving)
      matrix.push({
        label: 'B: Dạng (Tiếp diễn)',
        color: COLOR_MAP.B,
        cells: ['Be', '+ V-ing', '', '']
      });

      const col1 = conjugateBe(time);
      resultRow = [col1, '+ V-ing'];
      finalFormula = `S + ${col1} + V-ing`;

      intersections.push({
        title: 'Operator A + Be',
        formula: `${time} + Be => ${col1}`,
        description: `Operator A (${time}) tác động lên trợ động từ "Be".`
      });

    } else if (aspect === Aspect.Perfect) {
      // A + (Have + PII)
      matrix.push({
        label: 'B: Dạng (Hoàn thành)',
        color: COLOR_MAP.B,
        cells: ['Have', '+ PII', '', '']
      });

      const col1 = conjugateHave(time);
      resultRow = [col1, '+ PII'];
      finalFormula = `S + ${col1} + PII`;

       intersections.push({
        title: 'Operator A + Have',
        formula: `${time} + Have => ${col1}`,
        description: `Operator A (${time}) tác động lên trợ động từ "Have".`
      });

    } else if (aspect === Aspect.PerfectContinuous) {
      // A + (Have + Been + Ving)
      // Actually structure is Have + PII (Perfect) AND Be + Ving (Continuous)
      // But for E visualization, we can treat "Have + been + Ving" as the B block for simplicity in Active
      matrix.push({
        label: 'B: Dạng (HT Tiếp diễn)',
        color: COLOR_MAP.B,
        cells: ['Have', '+ Been', '+ V-ing', '']
      });

      const col1 = conjugateHave(time);
      resultRow = [col1, '+ been', '+ V-ing'];
      finalFormula = `S + ${col1} + been + V-ing`;

      intersections.push({
        title: 'Operator A + Have',
        formula: `${time} + Have => ${col1}`,
        description: `Operator A (${time}) tác động lên trợ động từ "Have".`
      });
    }

  } else {
    // --- PASSIVE VOICE LOGIC (The "Magic" Part) ---
    
    // D Row is always: Be + PII
    // We need to align columns: Aux1 | Aux2/Intersection | Main/Tail
    
    if (aspect === Aspect.Simple) {
      // A + (Be + PII)
      // Row B (Simple) is implicitly just "V" which becomes "Be" in passive
      matrix.push({
        label: 'B: Dạng (Đơn)',
        color: COLOR_MAP.B,
        cells: ['(V)', '(Implicit)', '']
      });
      matrix.push({
        label: 'D: Bị động',
        color: COLOR_MAP.D,
        cells: ['Be', '+ PII', '']
      });

      const col1 = conjugateBe(time);
      resultRow = [col1, '+ PII'];
      finalFormula = `S + ${col1} + PII`;

       intersections.push({
        title: 'Operator A + Be',
        formula: `${time} + Be => ${col1}`,
        description: `Operator A (${time}) tác động lên động từ "Be" (đại diện cho Bị động).`
      });

    } else if (aspect === Aspect.Continuous) {
      // Structure:
      // A: Time
      // B: Be   + V-ing
      // D:        Be    + PII
      
      // Reset Matrix for Alignment
      matrix.length = 0;
      matrix.push({ label: `A: Operator`, color: COLOR_MAP.A, cells: [time, '', ''] });
      matrix.push({ label: `B: Dạng (Tiếp diễn)`, color: COLOR_MAP.B, cells: ['Be', '+ V-ing', ''] });
      matrix.push({ label: `D: Thể (Bị động)`, color: COLOR_MAP.D, cells: ['', 'Be', '+ PII'] });

      const col1 = conjugateBe(time); // Time + Be (from B)
      const col2 = 'being'; // V-ing + Be (from D)
      const col3 = 'PII'; // PII (from D)

      resultRow = [col1, '+ being', '+ PII'];
      finalFormula = `S + ${col1} + being + PII`;

      intersections.push({
        title: 'Cột 1: A + Be',
        formula: `${time} + Be => ${col1}`,
        description: `Operator A (${time}) biến đổi trợ động từ đầu tiên "Be".`
      });
      intersections.push({
        title: 'Cột 2: Giao thoa (V-ing + Be)',
        formula: `V-ing + Be => being`,
        description: 'Đuôi của B (V-ing) ép đầu của D (Be) phải biến hình thành "being".'
      });

    } else if (aspect === Aspect.Perfect) {
      // Structure:
      // A: Time
      // B: Have + PII
      // D:        Be   + PII
      
      matrix.length = 0;
      matrix.push({ label: `A: Operator`, color: COLOR_MAP.A, cells: [time, '', ''] });
      matrix.push({ label: `B: Dạng (Hoàn thành)`, color: COLOR_MAP.B, cells: ['Have', '+ PII', ''] });
      matrix.push({ label: `D: Thể (Bị động)`, color: COLOR_MAP.D, cells: ['', 'Be', '+ PII'] });

      const col1 = conjugateHave(time);
      const col2 = 'been'; // PII + Be
      const col3 = 'PII';

      resultRow = [col1, '+ been', '+ PII'];
      finalFormula = `S + ${col1} + been + PII`;

      intersections.push({
        title: 'Cột 1: A + Have',
        formula: `${time} + Have => ${col1}`,
        description: `Operator A (${time}) biến đổi trợ động từ đầu tiên "Have".`
      });
      intersections.push({
        title: 'Cột 2: Giao thoa (PII + Be)',
        formula: `PII + Be => been`,
        description: 'Đuôi của B (Phân từ 2) ép đầu của D (Be) phải biến hình thành "been".'
      });

    } else if (aspect === Aspect.PerfectContinuous) {
       // Structure (Complex):
       // A: Time
       // B: Have + Been + V-ing
       // D:               Be    + PII
       
       matrix.length = 0;
       matrix.push({ label: `A: Operator`, color: COLOR_MAP.A, cells: [time, '', '', ''] });
       matrix.push({ label: `B: Dạng (HTTD)`, color: COLOR_MAP.B, cells: ['Have', '+ been', '+ V-ing', ''] });
       matrix.push({ label: `D: Thể (Bị động)`, color: COLOR_MAP.D, cells: ['', '', 'Be', '+ PII'] });

       const col1 = conjugateHave(time);
       const col2 = 'been';
       const col3 = 'being'; // V-ing + Be
       const col4 = 'PII';

       resultRow = [col1, '+ been', '+ being', '+ PII'];
       finalFormula = `S + ${col1} + been + being + PII`;

       intersections.push({
        title: 'Giao thoa (V-ing + Be)',
        formula: `V-ing + Be => being`,
        description: 'Đây là dạng rất hiếm. V-ing của B tác động lên Be của D.'
      });
    }
  }

  // --- EXAMPLES ---
   if (voice === Voice.Active) {
     if (aspect === Aspect.Simple) {
        if(time === Time.Present) example = "I write a letter.";
        if(time === Time.Past) example = "I wrote a letter.";
        if(time === Time.Future) example = "I will write a letter.";
     } else if (aspect === Aspect.Continuous) {
        if(time === Time.Present) example = "I am writing a letter.";
        if(time === Time.Past) example = "I was writing a letter.";
        if(time === Time.Future) example = "I will be writing a letter.";
     } else if (aspect === Aspect.Perfect) {
        if(time === Time.Present) example = "I have written a letter.";
        if(time === Time.Past) example = "I had written a letter.";
        if(time === Time.Future) example = "I will have written a letter.";
     } else { // Perfect Continuous
        if(time === Time.Present) example = "I have been writing a letter.";
        if(time === Time.Past) example = "I had been writing a letter.";
        if(time === Time.Future) example = "I will have been writing a letter.";
     }
  } else { // Passive
     if (aspect === Aspect.Simple) {
        if(time === Time.Present) example = "A letter is written by me.";
        if(time === Time.Past) example = "A letter was written by me.";
        if(time === Time.Future) example = "A letter will be written by me.";
     } else if (aspect === Aspect.Continuous) {
        if(time === Time.Present) example = "A letter is being written by me.";
        if(time === Time.Past) example = "A letter was being written by me.";
        if(time === Time.Future) example = "A letter will be being written by me.";
     } else if (aspect === Aspect.Perfect) {
        if(time === Time.Present) example = "A letter has been written by me.";
        if(time === Time.Past) example = "A letter had been written by me.";
        if(time === Time.Future) example = "A letter will have been written by me.";
     } else { 
        if(time === Time.Present) example = "A letter has been being written by me (Rare).";
        if(time === Time.Past) example = "A letter had been being written by me (Rare).";
        if(time === Time.Future) example = "A letter will have been being written by me (Rare).";
     }
  }


  return {
    name: `${time} ${aspect} ${voice}`,
    matrix,
    resultRow,
    intersections,
    finalFormula,
    example,
    conceptNotes: {
      eDefinition,
      dInteraction
    }
  };
};