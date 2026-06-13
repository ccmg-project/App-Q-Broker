import type { Chapter, Course } from './types';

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
