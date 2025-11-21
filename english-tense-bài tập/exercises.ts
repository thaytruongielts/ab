import { ExerciseSectionData } from './types';

export const EXERCISE_DATA: ExerciseSectionData[] = [
  {
    id: 'part1',
    title: 'PHẦN 1: BÀI TẬP CƠ BẢN (KHỞI ĐỘNG A + B)',
    description: 'Rèn luyện phản xạ xác định Thời (A) và Dạng (B). Hãy tự hỏi: Sự việc xảy ra lúc nào? Nó có đang diễn ra hay đã xong?',
    exercises: [
      // --- BÀI 1: CHIA ĐỘNG TỪ ---
      {
        id: 1,
        question: "Listen! Someone __________ (knock) at the door.",
        answer: "is knocking",
        explanation: {
          stepA: "'Listen!' → Mệnh lệnh thức ngay hiện tại (Present).",
          stepB: "Hành động đang xảy ra ngay lúc nói → Tiếp diễn (Continuous).",
          stepE: "A(Present) + B(Be + Ving) → is + knocking",
          result: "is knocking"
        }
      },
      {
        id: 2,
        question: "My father usually __________ (drink) coffee in the morning.",
        answer: "drinks",
        explanation: {
          stepA: "'Usually' → Thói quen ở hiện tại (Present).",
          stepB: "Thói quen lặp lại → Đơn (Simple).",
          stepE: "A(Present) + V → V(s/es)",
          result: "drinks"
        }
      },
      {
        id: 3,
        question: "We __________ (not/meet) each other since we left school.",
        answer: "haven't met",
        explanation: {
          stepA: "'Since' + mốc quá khứ → Kết quả kéo dài đến hiện tại (Present).",
          stepB: "Nhấn mạnh kết quả/trải nghiệm → Hoàn thành (Perfect).",
          stepE: "A(Present) + B(Have + PII) → have + met",
          result: "haven't met (hoặc have not met)"
        }
      },
      {
        id: 4,
        question: "Last night, I __________ (lose) my keys, so I couldn't get in.",
        answer: "lost",
        explanation: {
          stepA: "'Last night' → Quá khứ chấm dứt (Past).",
          stepB: "Kể lại sự kiện → Đơn (Simple).",
          stepE: "A(Past) + V → V2/ed",
          result: "lost"
        }
      },
      {
        id: 5,
        question: "They __________ (fly) to Japan next Tuesday.",
        answer: "are flying",
        explanation: {
          stepA: "Kế hoạch cố định trong tương lai gần.",
          stepB: "Dùng Hiện tại tiếp diễn để chỉ kế hoạch (Present Continuous for Future).",
          stepE: "A(Present) + B(Be + Ving) → are flying",
          result: "are flying (hoặc will fly)"
        }
      },
      {
        id: 6,
        question: "While I was walking home, it __________ (start) to rain.",
        answer: "started",
        explanation: {
          stepA: "'While... was walking' (Bối cảnh quá khứ).",
          stepB: "Hành động cắt ngang đột ngột → Đơn (Simple).",
          stepE: "A(Past) + V → started",
          result: "started"
        }
      },
      {
        id: 7,
        question: "She __________ (cook) dinner when the phone rang.",
        answer: "was cooking",
        explanation: {
          stepA: "'When the phone rang' (Mốc quá khứ).",
          stepB: "Hành động đang diễn ra tại mốc đó → Tiếp diễn (Continuous).",
          stepE: "A(Past) + B(Be + Ving) → was cooking",
          result: "was cooking"
        }
      },
      {
        id: 8,
        question: "I __________ (finish) my report by the time the boss came.",
        answer: "had finished",
        explanation: {
          stepA: "'By the time... came' (Trước một mốc quá khứ).",
          stepB: "Xong trước quá khứ → Hoàn thành (Perfect).",
          stepE: "A(Past) + B(Have + PII) → had finished",
          result: "had finished"
        }
      },
      {
        id: 9,
        question: "Look at the clouds! It __________ (rain).",
        answer: "is going to rain",
        explanation: {
          stepA: "Dự đoán có căn cứ hiện tại (Look at...).",
          stepB: "Tương lai gần (Near Future).",
          stepE: "Be going to + V",
          result: "is going to rain"
        }
      },
      {
        id: 10,
        question: "__________ you __________ (ever/eat) Sushi?",
        answer: "Have you ever eaten",
        explanation: {
          stepA: "Hỏi về trải nghiệm không rõ thời gian (Present).",
          stepB: "Hoàn thành (Perfect).",
          stepE: "A(Present) + B(Have + PII) → Have ... eaten",
          result: "Have you ever eaten"
        }
      },
      // --- BÀI 2: TRẮC NGHIỆM ---
      {
        id: 11,
        question: "My brother _____ football every afternoon.",
        options: ["A. play", "B. plays", "C. is playing", "D. played"],
        answer: "B",
        explanation: {
          stepA: "Every afternoon → Hiện tại.",
          stepE: "Ngôi thứ 3 số ít (My brother) → plays",
          result: "B. plays"
        }
      },
      {
        id: 12,
        question: "Yesterday, I _____ to the supermarket.",
        options: ["A. go", "B. goes", "C. went", "D. have gone"],
        answer: "C",
        explanation: {
          stepA: "Yesterday → Quá khứ đơn.",
          stepE: "Go → Went",
          result: "C. went"
        }
      },
      {
        id: 13,
        question: "We _____ for the bus right now.",
        options: ["A. wait", "B. waited", "C. are waiting", "D. were waiting"],
        answer: "C",
        explanation: {
          stepA: "Right now → Hiện tại.",
          stepB: "Đang diễn ra → Tiếp diễn.",
          stepE: "We + are + waiting",
          result: "C. are waiting"
        }
      },
      {
        id: 14,
        question: "By the time she arrived, the train _____.",
        options: ["A. left", "B. has left", "C. had left", "D. was leaving"],
        answer: "C",
        explanation: {
          stepA: "Trước 'arrived' (Quá khứ) → Quá khứ hoàn thành.",
          stepE: "Had + PII",
          result: "C. had left"
        }
      },
      {
        id: 15,
        question: "I promise I _____ you tomorrow.",
        options: ["A. help", "B. will help", "C. helped", "D. am helping"],
        answer: "B",
        explanation: {
          stepA: "Promise + Tomorrow → Tương lai đơn.",
          stepE: "Will + V",
          result: "B. will help"
        }
      }
    ]
  },
  {
    id: 'part2',
    title: 'PHẦN 2: NÂNG CAO (KẾT HỢP BỊ ĐỘNG D)',
    description: 'Gợi ý: Hãy tự hỏi "Chủ ngữ tự làm hay bị làm?" trước khi viết. Nếu bị làm, phải thêm D (Be + PII).',
    exercises: [
      // --- BÀI 3: CHIA ĐỘNG TỪ (BỊ ĐỘNG) ---
      {
        id: 16,
        question: "The letter __________ (send) yesterday.",
        answer: "was sent",
        explanation: {
          stepA: "Yesterday → Past.",
          stepD: "Thư không tự gửi → Passive (Be + PII).",
          stepE: "A(Past) + D(Be + PII) → was/were + sent.",
          result: "was sent"
        }
      },
      {
        id: 17,
        question: "This house __________ (build) right now.",
        answer: "is being built",
        explanation: {
          stepA: "Right now → Present.",
          stepB: "Tiếp diễn (Continuous).",
          stepD: "Nhà bị xây → Passive.",
          stepE: "A(Present) + B(Be + Ving) + D(Be + PII) → is + being + built",
          result: "is being built"
        }
      },
      {
        id: 18,
        question: "Shakespeare __________ (write) 'Romeo and Juliet'.",
        answer: "wrote",
        explanation: {
          stepA: "Sự thật quá khứ → Past.",
          stepD: "Shakespeare tự viết → Active (Chủ động).",
          stepE: "V2 của write → wrote",
          result: "wrote"
        }
      },
      {
        id: 19,
        question: "'Romeo and Juliet' __________ (write) by Shakespeare.",
        answer: "was written",
        explanation: {
          stepA: "Quá khứ → Past.",
          stepD: "Kịch được viết bởi ông ấy → Passive.",
          stepE: "A(Past) + D(Be + PII) → was written",
          result: "was written"
        }
      },
      {
        id: 20,
        question: "My car __________ (repair) when I arrived at the garage.",
        answer: "was being repaired",
        explanation: {
          stepA: "When I arrived (Past).",
          stepB: "Đang xảy ra lúc đó → Continuous.",
          stepD: "Xe được sửa → Passive.",
          stepE: "A(Past) + B + D → was + being + repaired",
          result: "was being repaired"
        }
      },
      {
        id: 21,
        question: "This assignment __________ (must/finish) by Friday.",
        answer: "must be finished",
        explanation: {
          stepA: "Modal Verb (Must).",
          stepD: "Bài tập được hoàn thành → Passive.",
          stepE: "Must + Be + PII",
          result: "must be finished"
        }
      },
      {
        id: 22,
        question: "Many accidents __________ (cause) by careless driving every year.",
        answer: "are caused",
        explanation: {
          stepA: "Every year → Present.",
          stepD: "Tai nạn bị gây ra → Passive.",
          stepE: "A(Present) + D(Be + PII) → are caused",
          result: "are caused"
        }
      },
      {
        id: 23,
        question: "I __________ (wait) for you for 2 hours! Where have you been?",
        answer: "have been waiting",
        explanation: {
          stepA: "For 2 hours + kết quả hiện tại → Present Perfect.",
          stepB: "Nhấn mạnh tính liên tục → Continuous.",
          stepD: "Tự chờ → Active.",
          stepE: "Have + been + Ving",
          result: "have been waiting"
        }
      },
      {
        id: 24,
        question: "By next year, a new bridge __________ (construct) here.",
        answer: "will have been constructed",
        explanation: {
          stepA: "By next year → Future Perfect (Tương lai hoàn thành).",
          stepD: "Cầu được xây → Passive.",
          stepE: "A(Future) + B(Have PII) + D(Be PII) → will have + been + constructed",
          result: "will have been constructed (hoặc will be constructed)"
        }
      },
      {
        id: 25,
        question: "The thief __________ (catch) by the police last night.",
        answer: "was caught",
        explanation: {
          stepA: "Last night → Past.",
          stepD: "Trộm bị bắt → Passive.",
          stepE: "A(Past) + D(Be + PII) → was caught",
          result: "was caught"
        }
      },
      // --- BÀI 4: TRẮC NGHIỆM BẪY ---
      {
        id: 26,
        question: "The flowers _______ every morning by the gardener.",
        options: ["A. water", "B. are watering", "C. are watered", "D. were watered"],
        answer: "C",
        explanation: {
          stepA: "Every morning → Hiện tại.",
          stepD: "Hoa được tưới (by gardener) → Bị động.",
          stepE: "Are + PII",
          result: "C. are watered"
        }
      },
      {
        id: 27,
        question: "When I came, the room _______.",
        options: ["A. was cleaning", "B. is being cleaned", "C. was being cleaned", "D. has cleaned"],
        answer: "C",
        explanation: {
          stepA: "Came (Quá khứ).",
          stepB: "Hành động đang xảy ra → Tiếp diễn.",
          stepD: "Phòng được dọn → Bị động.",
          stepE: "Was + being + cleaned",
          result: "C. was being cleaned"
        }
      },
      {
        id: 28,
        question: "My bike _______ last week.",
        options: ["A. stole", "B. was stolen", "C. has been stolen", "D. is stolen"],
        answer: "B",
        explanation: {
          stepA: "Last week → Quá khứ đơn.",
          stepD: "Xe bị trộm → Bị động.",
          stepE: "Was + stolen",
          result: "B. was stolen"
        }
      },
      {
        id: 29,
        question: "I realized that my wallet _______.",
        options: ["A. had stolen", "B. had been stolen", "C. has been stolen", "D. was stealing"],
        answer: "B",
        explanation: {
          stepA: "Realized (Quá khứ). Việc mất ví xảy ra trước đó → Quá khứ hoàn thành.",
          stepD: "Ví bị trộm → Bị động.",
          stepE: "Had + been + stolen",
          result: "B. had been stolen"
        }
      },
      {
        id: 30,
        question: "English _______ all over the world.",
        options: ["A. speaks", "B. is spoken", "C. spoke", "D. has spoken"],
        answer: "B",
        explanation: {
          stepA: "Sự thật hiển nhiên → Hiện tại.",
          stepD: "Tiếng Anh được nói → Bị động.",
          stepE: "Is + spoken",
          result: "B. is spoken"
        }
      }
    ]
  },
  {
    id: 'part3',
    title: 'PHẦN 3: SỬA LỖI SAI (DEBUG CÔNG THỨC)',
    description: 'Tìm thành phần bị tính toán sai trong chuỗi cộng E (Sai Operator? Thiếu Be? Sai cột PII?)',
    exercises: [
      {
        id: 31,
        question: "(A) Look! The (B) bus (C) comes. (D) Let's hurry.",
        answer: "C",
        explanation: {
          stepA: "Look! → Hiện tại tiếp diễn.",
          stepE: "Phải là 'is coming' thay vì 'comes'.",
          result: "C (sửa thành 'is coming')"
        }
      },
      {
        id: 32,
        question: "I (A) have (B) seen him (C) since (D) three months.",
        answer: "D",
        explanation: {
          stepA: "Khoảng thời gian (3 months) dùng 'For', mốc thời gian dùng 'Since'.",
          result: "D (sửa thành 'for')"
        }
      },
      {
        id: 33,
        question: "(A) When I (B) arrived, they (C) was having (D) dinner.",
        answer: "C",
        explanation: {
          stepA: "They (số nhiều).",
          stepE: "To be quá khứ số nhiều là 'Were', không phải 'Was'.",
          result: "C (sửa thành 'were having')"
        }
      },
      {
        id: 34,
        question: "The house (A) will (B) built (C) next (D) year.",
        answer: "B",
        explanation: {
          stepA: "Will (Tương lai).",
          stepD: "Bị động thiếu 'Be'. Công thức: Will + Be + PII.",
          result: "B (sửa thành 'be built')"
        }
      },
      {
        id: 35,
        question: "If I (A) am (B) you, I (C) would study (D) harder.",
        answer: "A",
        explanation: {
          stepA: "Câu điều kiện loại 2 (giả định không thật).",
          stepE: "To be luôn là 'Were' cho mọi ngôi.",
          result: "A (sửa thành 'were')"
        }
      },
      {
        id: 36,
        question: "By the time we (A) got there, the movie (B) started (C) already.",
        answer: "B",
        explanation: {
          stepA: "Xảy ra trước hành động quá khứ (got) → Quá khứ hoàn thành.",
          stepE: "Thiếu trợ từ 'Had'.",
          result: "B (sửa thành 'had started')"
        }
      },
      {
        id: 37,
        question: "This picture (A) painted (B) by Picasso (C) many years (D) ago.",
        answer: "A",
        explanation: {
          stepA: "Câu bị động (by Picasso).",
          stepE: "Thiếu động từ to be. Quá khứ đơn bị động: Was/Were + PII.",
          result: "A (sửa thành 'was painted')"
        }
      },
      {
        id: 38,
        question: "She asked me (A) where (B) was I (C) going (D) then.",
        answer: "B",
        explanation: {
          stepA: "Câu tường thuật gián tiếp.",
          stepE: "Không đảo ngữ (Was I). Phải xuôi chủ ngữ + động từ (I was).",
          result: "B (sửa thành 'I was')"
        }
      },
      {
        id: 39,
        question: "Everything (A) should (B) done (C) with (D) care.",
        answer: "B",
        explanation: {
          stepA: "Modal verb 'Should' + Passive.",
          stepE: "Thiếu 'be'. Should + be + done.",
          result: "B (sửa thành 'be done')"
        }
      },
      {
        id: 40,
        question: "(A) While I (B) was walking, I (C) was meeting (D) him.",
        answer: "C",
        explanation: {
          stepA: "Hành động cắt ngang (Gặp) chia quá khứ đơn.",
          stepE: "Không dùng tiếp diễn cho hành động ngắn này.",
          result: "C (sửa thành 'met')"
        }
      }
    ]
  }
];