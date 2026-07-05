import type { Chapter, Course, LuyenTapQuestion } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    badge: 'GRESA',
    image: 'https://picsum.photos/seed/chuyen-de-1/600/300',
    imageSubtag: '',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 1: Các quy định pháp luật về  kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
  {
    id: '2',
    badge: 'GRESA',
    image: 'https://picsum.photos/seed/chuyen-de-2/600/300',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 2: Các quy định pháp luật về nhà ở liên quan đến kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
  {
    id: '3',
    badge: 'GRESA',
    image: 'https://picsum.photos/seed/chuyen-de-3/600/300',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 3: Pháp luật về công chứng liên quan đến kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
  {
    id: '4',
    badge: 'GRESA',
    image: 'https://picsum.photos/seed/chuyen-de-4/600/300',
    category: 'CHUYÊN ĐỀ ĐÀO TẠO',
    name: 'Chuyên đề 4: Các quy định về thuế và phí trong kinh doanh bất động sản',
    level: 'Cơ bản',
    language: 'Vietnamese',
    isFree: true,
  },
];

const LUYEN_TAP_QUESTIONS_BASE: LuyenTapQuestion[] = [
  {
    id: 'lt-q1',
    index: 1,
    text: 'Tại sao Luật kinh doanh bất động sản 2023 lại mở rộng đáng kể các khu vực cấm "phân lô, bán nền"?',
    options: [
      { key: 'A', text: 'Để tăng giá đất nền tại các khu vực được phép.' },
      { key: 'B', text: 'Để khuyến khích người dân mua căn hộ chung cư thay vì đất nền.' },
      { key: 'C', text: 'Để kiểm soát phát triển đô thị, khuyến khích các dự án đồng bộ, cải thiện quy hoạch và cảnh quan tại các đô thị lớn và vừa.' },
      { key: 'D', text: 'Để tạo điều kiện cho các chủ đầu tư lớn độc quyền thị trường đất nền.' },
    ],
    correctKey: 'C',
    explanation: 'Luật KDBDS 2023 mở rộng vùng cấm phân lô bán nền nhằm kiểm soát phát triển đô thị có tổ chức, hạn chế tình trạng đất nền manh mún, khuyến khích đầu tư dự án đồng bộ có hạ tầng, cải thiện mỹ quan và quy hoạch đô thị.',
  },
  {
    id: 'lt-q2',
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
    id: 'lt-q3',
    index: 3,
    text: 'Hợp đồng mua bán nhà ở giữa cá nhân với cá nhân có bắt buộc phải công chứng hoặc chứng thực không?',
    options: [
      { key: 'A', text: 'Không bắt buộc, chỉ cần hai bên đồng ý.' },
      { key: 'B', text: 'Bắt buộc phải công chứng hoặc chứng thực.' },
      { key: 'C', text: 'Chỉ bắt buộc khi giá trị trên 1 tỷ đồng.' },
      { key: 'D', text: 'Do UBND cấp xã quyết định.' },
    ],
    correctKey: 'B',
    explanation: 'Hợp đồng mua bán nhà ở giữa cá nhân với cá nhân bắt buộc phải được công chứng hoặc chứng thực. Đây là điều kiện có hiệu lực của hợp đồng theo Luật Nhà ở.',
  },
  {
    id: 'lt-q4',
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
    id: 'lt-q5',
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
    id: 'lt-q6',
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
    id: 'lt-q7',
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
    id: 'lt-q8',
    index: 8,
    text: 'Điều kiện để bất động sản hình thành trong tương lai được đưa vào kinh doanh là gì?',
    options: [
      { key: 'A', text: 'Có giấy phép xây dựng và đã khởi công.' },
      { key: 'B', text: 'Được cơ quan nhà nước chấp thuận đầu tư.' },
      { key: 'C', text: 'Có bảo lãnh của ngân hàng thương mại.' },
      { key: 'D', text: 'Cả A và C.' },
    ],
    correctKey: 'D',
    explanation: 'Bất động sản hình thành trong tương lai được đưa vào kinh doanh phải có giấy phép xây dựng, đã khởi công và có bảo lãnh của ngân hàng thương mại.',
  },
  {
    id: 'lt-q9',
    index: 9,
    text: 'Thời gian tối đa để chủ đầu tư bàn giao nhà ở cho người mua sau khi nhận đủ tiền là bao lâu?',
    options: [
      { key: 'A', text: '30 ngày.' },
      { key: 'B', text: '45 ngày.' },
      { key: 'C', text: '60 ngày.' },
      { key: 'D', text: '90 ngày.' },
    ],
    correctKey: 'C',
    explanation: 'Sau khi nhận đủ tiền theo hợp đồng, chủ đầu tư phải bàn giao nhà ở cho người mua trong thời hạn tối đa 60 ngày, trừ trường hợp các bên có thỏa thuận khác.',
  },
  {
    id: 'lt-q10',
    index: 10,
    text: 'Kinh doanh bất động sản theo nghĩa rộng bao gồm những hoạt động nào?',
    options: [
      { key: 'A', text: 'Chỉ mua bán và cho thuê bất động sản.' },
      { key: 'B', text: 'Mua bán, chuyển nhượng, cho thuê, cho thuê mua bất động sản và cung cấp dịch vụ bất động sản.' },
      { key: 'C', text: 'Môi giới và tư vấn bất động sản.' },
      { key: 'D', text: 'Đầu tư xây dựng và bán nhà ở.' },
    ],
    correctKey: 'B',
    explanation: 'Kinh doanh bất động sản bao gồm các hoạt động: mua bán, chuyển nhượng, cho thuê, cho thuê mua bất động sản và cung cấp dịch vụ bất động sản (môi giới, sàn giao dịch, tư vấn, quản lý).',
  },
];

export function getQuestionsForChuyenDe(_chuyenDeId: string): LuyenTapQuestion[] {
  const base = LUYEN_TAP_QUESTIONS_BASE;
  const result: LuyenTapQuestion[] = [];
  let globalIndex = 1;
  while (result.length < 40) {
    for (const q of base) {
      if (result.length >= 40)
        break;
      result.push({
        ...q,
        id: `${q.id}-${globalIndex}`,
        index: globalIndex,
      });
      globalIndex++;
    }
  }
  return result;
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'I',
    badge: 'I',
    title: 'CHƯƠNG MỞ ĐẦU - GIẢI THÍCH TỪ NGỮ',
    sections: [
      {
        id: 'I-1',
        title: 'Khái niệm kinh doanh bất động sản',
        content: [
          {
            type: 'text',
            text: 'Kinh doanh bất động sản là hoạt động nhằm mục đích sinh lợi thông qua việc đầu tư vốn để thực hiện các hoạt động như mua bán, chuyển nhượng, cho thuê, cho thuê mua bất động sản hoặc cung cấp dịch vụ bất động sản.',
          },
        ],
      },
      {
        id: 'I-2',
        title: 'Các khái niệm liên quan',
        content: [
          { type: 'bullet', text: 'Kinh doanh dịch vụ bất động sản: Bao gồm kinh doanh các dịch vụ: sàn giao dịch bất động sản, môi giới bất động sản, tư vấn bất động sản, quản lý bất động sản.' },
          { type: 'bullet', text: 'Dự án bất động sản: Dự án đầu tư xây dựng công trình để kinh doanh nhà ở, công trình xây dựng, quyền sử dụng đất đã có hạ tầng kỹ thuật được cơ quan nhà nước có thẩm quyền chấp thuận theo quy định của pháp luật.' },
          { type: 'bullet', text: 'Nhà ở, công trình xây dựng có sẵn: Nhà ở, công trình xây dựng đã hoàn thành việc xây dựng và đưa vào sử dụng.' },
        ],
      },
    ],
  },
  {
    id: 'A',
    badge: 'A',
    title: 'CÁC QUY ĐỊNH PHÁP LUẬT VỀ ĐIỀU KIỆN ĐỐI VỚI TỔ CHỨC, CÁ NHÂN KHI KINH DOANH BẤT ĐỘNG SẢN',
    sections: [
      {
        id: 'A-1',
        title: 'Điều 9 — Điều kiện đối với tổ chức, cá nhân khi kinh doanh bất động sản',
        content: [
          { type: 'text', text: 'Tổ chức, cá nhân kinh doanh bất động sản phải thành lập doanh nghiệp hoặc hợp tác xã, có vốn pháp định không thấp hơn mức vốn pháp định theo quy định của Chính phủ và phải công khai trên trang thông tin điện tử của doanh nghiệp, hợp tác xã.' },
        ],
      },
    ],
  },
  {
    id: 'B',
    badge: 'B',
    title: 'CÁC QUY ĐỊNH PHÁP LUẬT VỀ ĐIỀU KIỆN CÁC LOẠI BẤT ĐỘNG SẢN, DỰ ÁN BẤT ĐỘNG SẢN ĐƯA VÀO KINH DOANH',
    sections: [
      {
        id: 'B-1',
        title: 'Điều 5 — Các loại bất động sản, dự án bất động sản đưa vào kinh doanh',
        content: [
          { type: 'text', text: 'Các loại bất động sản đưa vào kinh doanh theo quy định của Luật này bao gồm nhà ở, công trình xây dựng và quyền sử dụng đất theo quy định của pháp luật về đất đai.' },
        ],
      },
      {
        id: 'B-2',
        title: 'Điều 14 — Điều kiện của nhà ở, công trình xây dựng đưa vào kinh doanh',
        content: [
          { type: 'bullet', text: 'Có đăng ký quyền sở hữu nhà ở, công trình xây dựng gắn với quyền sử dụng đất trong Giấy chứng nhận theo quy định của pháp luật về đất đai.' },
          { type: 'bullet', text: 'Không có tranh chấp về quyền sử dụng đất, quyền sở hữu nhà ở, công trình xây dựng.' },
          { type: 'bullet', text: 'Không bị kê biên để bảo đảm thi hành án theo quy định của pháp luật thi hành án dân sự.' },
        ],
      },
    ],
  },
];
