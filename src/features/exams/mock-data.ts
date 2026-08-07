import type { Exam, ExamHistory, Question } from './types';

export const EXAMS: Exam[] = [
  {
    id: '1',
    order: 1,
    title: 'Đề Cơ Sở Số 1',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-1/600/300',
  },
  {
    id: '2',
    order: 2,
    title: 'Đề Cơ Sở Số 2',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'da-lam',
    image: 'https://picsum.photos/seed/exam-2/600/300',
  },
  {
    id: '3',
    order: 3,
    title: 'Đề Cơ Sở Số 3',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'da-lam',
    image: 'https://picsum.photos/seed/exam-3/600/300',
  },
  {
    id: '4',
    order: 4,
    title: 'Đề Cơ Sở Số 4',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-4/600/300',
  },
  {
    id: '5',
    order: 5,
    title: 'Đề Cơ Sở Số 5',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'da-lam',
    image: 'https://picsum.photos/seed/exam-5/600/300',
  },
  {
    id: '6',
    order: 6,
    title: 'Đề Cơ Sở Số 6',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-6/600/300',
  },
  {
    id: '7',
    order: 7,
    title: 'Đề Cơ Sở Số 7',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-7/600/300',
  },
  {
    id: '8',
    order: 8,
    title: 'Đề Cơ Sở Số 8',
    questionCount: 40,
    durationMinutes: 120,
    category: 'co-so',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-8/600/300',
  },
  {
    id: '9',
    order: 1,
    title: 'Đề Chuyên Môn Số 1',
    questionCount: 50,
    durationMinutes: 150,
    category: 'chuyen-mon',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-9/600/300',
  },
  {
    id: '10',
    order: 2,
    title: 'Đề Chuyên Môn Số 2',
    questionCount: 50,
    durationMinutes: 150,
    category: 'chuyen-mon',
    status: 'da-lam',
    image: 'https://picsum.photos/seed/exam-10/600/300',
  },
  {
    id: '11',
    order: 3,
    title: 'Đề Chuyên Môn Số 3',
    questionCount: 50,
    durationMinutes: 150,
    category: 'chuyen-mon',
    status: 'chua-lam',
    image: 'https://picsum.photos/seed/exam-11/600/300',
  },
];

// 10 câu hỏi mẫu dùng chung cho tất cả đề (thực tế sẽ filter theo examId)
export const QUESTIONS: Question[] = [
  {
    id: 'q1',
    examId: '1',
    index: 1,
    text: 'Tranh chấp đất đai mà các bên không hòa giải được thì gửi đơn đến cơ quan nào để hòa giải?',
    options: [
      { key: 'A', text: 'UBND cấp xã nơi có đất tranh chấp.' },
      { key: 'B', text: 'Sở Tài nguyên và Môi trường.' },
      { key: 'C', text: 'Phòng Tài nguyên và Môi trường.' },
      { key: 'D', text: 'Tòa án tỉnh nơi có đất tranh chấp.' },
    ],
    correctKey: 'A',
    explanation: 'Theo Luật Đất đai, tranh chấp đất đai mà các bên không tự hòa giải được thì gửi đơn đến UBND cấp xã nơi có đất tranh chấp để hòa giải. Đây là thủ tục hòa giải bắt buộc trước khi khởi kiện ra tòa án.',
  },
  {
    id: 'q2',
    examId: '1',
    index: 2,
    text: 'Tổ chức, cá nhân kinh doanh bất động sản phải có vốn pháp định không thấp hơn bao nhiêu?',
    options: [
      { key: 'A', text: '5 tỷ đồng.' },
      { key: 'B', text: '10 tỷ đồng.' },
      { key: 'C', text: '20 tỷ đồng.' },
      { key: 'D', text: '50 tỷ đồng.' },
    ],
    correctKey: 'C',
    explanation: 'Tổ chức, cá nhân kinh doanh bất động sản phải thành lập doanh nghiệp hoặc hợp tác xã và có vốn pháp định không thấp hơn 20 tỷ đồng theo quy định của pháp luật về kinh doanh bất động sản.',
  },
  {
    id: 'q3',
    examId: '1',
    index: 3,
    text: 'Hợp đồng mua bán nhà ở bắt buộc phải được công chứng hoặc chứng thực theo quy định của pháp luật. Quy định này áp dụng với trường hợp nào?',
    options: [
      { key: 'A', text: 'Mua bán nhà ở thương mại.' },
      { key: 'B', text: 'Mua bán nhà ở xã hội.' },
      { key: 'C', text: 'Mua bán nhà ở giữa cá nhân với cá nhân.' },
      { key: 'D', text: 'Tất cả các trường hợp trên.' },
    ],
    correctKey: 'C',
    explanation: 'Hợp đồng mua bán nhà ở giữa cá nhân với cá nhân bắt buộc phải được công chứng hoặc chứng thực. Các trường hợp một bên là tổ chức kinh doanh bất động sản thì có thể không bắt buộc công chứng theo thỏa thuận.',
  },
  {
    id: 'q4',
    examId: '1',
    index: 4,
    text: 'Thời hạn tối đa cho thuê nhà ở theo quy định của Luật Nhà ở là bao lâu?',
    options: [
      { key: 'A', text: '30 năm.' },
      { key: 'B', text: '50 năm.' },
      { key: 'C', text: '70 năm.' },
      { key: 'D', text: 'Không giới hạn.' },
    ],
    correctKey: 'B',
    explanation: 'Theo Luật Nhà ở, thời hạn cho thuê nhà ở do các bên thỏa thuận nhưng tối đa không vượt quá 50 năm, phù hợp với thời hạn sử dụng đất và quyền sở hữu nhà ở.',
  },
  {
    id: 'q5',
    examId: '1',
    index: 5,
    text: 'Chứng chỉ hành nghề môi giới bất động sản có thời hạn bao lâu?',
    options: [
      { key: 'A', text: '3 năm.' },
      { key: 'B', text: '5 năm.' },
      { key: 'C', text: '7 năm.' },
      { key: 'D', text: 'Không có thời hạn.' },
    ],
    correctKey: 'B',
    explanation: 'Chứng chỉ hành nghề môi giới bất động sản có thời hạn 5 năm kể từ ngày cấp. Hết thời hạn, người hành nghề phải làm thủ tục cấp lại theo quy định.',
  },
  {
    id: 'q6',
    examId: '1',
    index: 6,
    text: 'Sàn giao dịch bất động sản phải có diện tích tối thiểu là bao nhiêu để hoạt động?',
    options: [
      { key: 'A', text: '50m².' },
      { key: 'B', text: '100m².' },
      { key: 'C', text: '150m².' },
      { key: 'D', text: '200m².' },
    ],
    correctKey: 'A',
    explanation: 'Sàn giao dịch bất động sản phải có diện tích tối thiểu 50m² để bố trí khu vực làm việc, tiếp khách và lưu trữ hồ sơ giao dịch theo quy định.',
  },
  {
    id: 'q7',
    examId: '1',
    index: 7,
    text: 'Cá nhân nước ngoài được phép sở hữu nhà ở tại Việt Nam với điều kiện nào?',
    options: [
      { key: 'A', text: 'Được phép nhập cảnh vào Việt Nam.' },
      { key: 'B', text: 'Có hộ khẩu thường trú tại Việt Nam.' },
      { key: 'C', text: 'Kết hôn với công dân Việt Nam.' },
      { key: 'D', text: 'Đầu tư trực tiếp vào Việt Nam.' },
    ],
    correctKey: 'A',
    explanation: 'Cá nhân nước ngoài được phép sở hữu nhà ở tại Việt Nam khi được phép nhập cảnh vào Việt Nam, không bắt buộc phải có hộ khẩu thường trú hay kết hôn với công dân Việt Nam.',
  },
  {
    id: 'q8',
    examId: '1',
    index: 8,
    text: 'Phí công chứng hợp đồng mua bán bất động sản được tính dựa trên cơ sở nào?',
    options: [
      { key: 'A', text: 'Giá trị hợp đồng theo thỏa thuận.' },
      { key: 'B', text: 'Giá đất do UBND tỉnh quy định.' },
      { key: 'C', text: 'Giá thị trường tại thời điểm công chứng.' },
      { key: 'D', text: 'Mức phí cố định do Nhà nước quy định.' },
    ],
    correctKey: 'A',
    explanation: 'Phí công chứng hợp đồng mua bán bất động sản được tính theo tỷ lệ phần trăm trên giá trị hợp đồng theo thỏa thuận của các bên, theo biểu phí công chứng hiện hành.',
  },
  {
    id: 'q9',
    examId: '1',
    index: 9,
    text: 'Điều kiện để bất động sản hình thành trong tương lai được đưa vào kinh doanh là gì?',
    options: [
      { key: 'A', text: 'Có giấy phép xây dựng và đã khởi công.' },
      { key: 'B', text: 'Được cơ quan nhà nước chấp thuận đầu tư.' },
      { key: 'C', text: 'Có bảo lãnh của ngân hàng thương mại.' },
      { key: 'D', text: 'Cả A và C.' },
    ],
    correctKey: 'D',
    explanation: 'Bất động sản hình thành trong tương lai được đưa vào kinh doanh phải có giấy phép xây dựng, đã khởi công và có bảo lãnh của ngân hàng thương mại đối với nghĩa vụ tài chính của chủ đầu tư. Do đó cả A và C đều đúng.',
  },
  {
    id: 'q10',
    examId: '1',
    index: 10,
    text: 'Thời gian tối đa để chủ đầu tư bàn giao nhà ở cho người mua sau khi nhận đủ tiền là bao lâu?',
    options: [
      { key: 'A', text: '30 ngày.' },
      { key: 'B', text: '45 ngày.' },
      { key: 'C', text: '60 ngày.' },
      { key: 'D', text: '90 ngày.' },
    ],
    correctKey: 'C',
    explanation: 'Sau khi nhận đủ tiền theo hợp đồng, chủ đầu tư phải bàn giao nhà ở cho người mua trong thời hạn tối đa 60 ngày, trừ trường hợp các bên có thỏa thuận khác phù hợp quy định.',
  },
];

// Lịch sử làm bài mẫu (mock). Sau này sẽ lấy từ API.
export const EXAM_HISTORY: ExamHistory[] = [
  {
    id: 'h1',
    examId: '2',
    date: '23/6/2026',
    score: 0,
    totalQuestions: 40,
    durationSeconds: 1320,
  },
  {
    id: 'h2',
    examId: '3',
    date: '20/6/2026',
    score: 28,
    totalQuestions: 40,
    durationSeconds: 4200,
  },
  {
    id: 'h3',
    examId: '5',
    date: '18/6/2026',
    score: 35,
    totalQuestions: 40,
    durationSeconds: 3900,
  },
];

export function getExamById(id: string): Exam | undefined {
  return EXAMS.find(e => e.id === id);
}

export function getHistoryByExamId(examId: string): ExamHistory[] {
  return EXAM_HISTORY.filter(h => h.examId === examId);
}

export function getQuestionsByExamId(examId: string): Question[] {
  // Trả về 10 câu mẫu cho mọi đề (thực tế sẽ filter theo examId)
  return QUESTIONS.map(q => ({ ...q, examId }));
}
