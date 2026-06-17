import type { EssayQuestion } from '@/features/essay-exam/types/essay-question.type';

const CORE_RUBRIC = [
  {
    id: 'coverage',
    title: 'Bao phủ ý chính',
    description: 'Trả lời đúng trọng tâm, có đủ các ý bắt buộc của đề.',
    maxScore: 4,
  },
  {
    id: 'reasoning',
    title: 'Lập luận',
    description: 'Giải thích mạch lạc, có phân tích thay vì chỉ liệt kê.',
    maxScore: 3,
  },
  {
    id: 'structure',
    title: 'Cấu trúc bài viết',
    description: 'Bài có mở ý, thân ý, kết luận hoặc ví dụ rõ ràng.',
    maxScore: 3,
  },
] satisfies EssayQuestion['rubric'];

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 'essay-001',
    title: 'Nguyên lý hoạt động của HTTP',
    prompt:
      'Trình bày cơ chế request và response trong HTTP. Phân tích vai trò của method, status code, header và body trong quá trình client giao tiếp với server.',
    sampleAnswer:
      'HTTP hoạt động theo mô hình client gửi request và server trả response. Request thường gồm method để biểu thị hành động, URL để xác định tài nguyên, header để bổ sung metadata và body khi cần gửi dữ liệu. Response gồm status code thể hiện kết quả xử lý, header mô tả dữ liệu trả về và body chứa nội dung chính. Cơ chế này giúp client và server giao tiếp độc lập, rõ ràng và dễ mở rộng.',
    category: 'backend',
    difficulty: 'medium',
    estimatedMinutes: 18,
    keywords: ['request', 'response', 'method', 'status code', 'header', 'body'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-002',
    title: 'So sánh REST API và GraphQL',
    prompt:
      'Phân tích điểm giống và khác nhau giữa REST API và GraphQL. Nêu tình huống nên ưu tiên từng hướng thiết kế API.',
    sampleAnswer:
      'REST tổ chức tài nguyên qua nhiều endpoint và sử dụng các HTTP method quen thuộc. GraphQL thường dùng một endpoint và cho phép client chỉ định chính xác dữ liệu cần lấy. REST phù hợp với hệ thống đơn giản, cache dễ và quy ước rõ. GraphQL phù hợp khi giao diện cần dữ liệu linh hoạt, nhiều màn hình có nhu cầu dữ liệu khác nhau hoặc cần giảm over-fetching và under-fetching.',
    category: 'backend',
    difficulty: 'medium',
    estimatedMinutes: 20,
    keywords: ['rest', 'graphql', 'endpoint', 'cache', 'over-fetching', 'under-fetching'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-003',
    title: 'Quản lý state trong ứng dụng mobile',
    prompt:
      'Trình bày vai trò của state cục bộ, global state và server state trong ứng dụng React Native. Đưa ra ví dụ sử dụng phù hợp cho từng loại.',
    sampleAnswer:
      'State cục bộ dùng cho dữ liệu chỉ liên quan đến một component như trạng thái mở modal hoặc text nhập vào. Global state dùng cho dữ liệu cần chia sẻ rộng như thông tin người dùng hoặc theme. Server state là dữ liệu lấy từ API, cần cache, refetch và xử lý loading hoặc error. Tách đúng ba loại state giúp ứng dụng dễ bảo trì, tránh đồng bộ thủ công và giảm render không cần thiết.',
    category: 'frontend',
    difficulty: 'medium',
    estimatedMinutes: 18,
    keywords: ['local state', 'global state', 'server state', 'cache', 'refetch', 'react native'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-004',
    title: 'Vai trò của TypeScript strict mode',
    prompt:
      'Giải thích strict mode trong TypeScript giúp cải thiện chất lượng code như thế nào. Nêu ít nhất ba lợi ích khi áp dụng trong dự án lớn.',
    sampleAnswer:
      'Strict mode buộc TypeScript kiểm tra kiểu chặt chẽ hơn, đặc biệt với null, undefined và các kiểu suy luận thiếu rõ ràng. Lợi ích gồm phát hiện lỗi sớm khi build, tăng khả năng tự mô tả của code, hỗ trợ refactor an toàn hơn và giảm lỗi runtime. Trong dự án lớn, strict mode còn giúp các module giao tiếp với nhau qua contract rõ ràng.',
    category: 'typescript',
    difficulty: 'easy',
    estimatedMinutes: 14,
    keywords: ['strict mode', 'null', 'undefined', 'runtime', 'refactor', 'contract'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-005',
    title: 'Cơ chế xác thực bằng token',
    prompt:
      'Mô tả luồng đăng nhập sử dụng access token và refresh token. Phân tích rủi ro bảo mật thường gặp và cách giảm thiểu.',
    sampleAnswer:
      'Sau khi đăng nhập thành công, server cấp access token có thời hạn ngắn và refresh token có thời hạn dài hơn. Client dùng access token để gọi API, khi hết hạn sẽ dùng refresh token để xin access token mới. Rủi ro gồm token bị lộ, refresh token bị đánh cắp hoặc lưu trữ không an toàn. Có thể giảm thiểu bằng lưu trữ an toàn, thời hạn hợp lý, rotate refresh token và thu hồi token khi phát hiện bất thường.',
    category: 'security',
    difficulty: 'hard',
    estimatedMinutes: 24,
    keywords: ['access token', 'refresh token', 'rotation', 'revoke', 'secure storage', 'expiration'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-006',
    title: 'Tối ưu hiệu năng danh sách dài',
    prompt:
      'Trình bày các kỹ thuật tối ưu khi hiển thị danh sách nhiều phần tử trong React Native. Liên hệ với việc sử dụng FlashList.',
    sampleAnswer:
      'Danh sách dài cần tối ưu bằng virtualization, key ổn định, item có chiều cao dự đoán tốt, hạn chế render lại và tránh tính toán nặng trong renderItem. FlashList cải thiện hiệu năng bằng cách tái sử dụng item view và ước lượng kích thước hiệu quả hơn. Khi kết hợp dữ liệu memoized, component item tách riêng và UI nhẹ, trải nghiệm cuộn sẽ mượt hơn.',
    category: 'react-native',
    difficulty: 'medium',
    estimatedMinutes: 16,
    keywords: ['virtualization', 'key', 'renderItem', 'FlashList', 'memo', 'estimated size'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-007',
    title: 'Dark mode trong thiết kế giao diện',
    prompt:
      'Phân tích các nguyên tắc quan trọng khi xây dựng giao diện hỗ trợ dark mode. Nêu ví dụ về màu nền, màu chữ và trạng thái tương tác.',
    sampleAnswer:
      'Dark mode cần đảm bảo tương phản đủ tốt, tránh nền đen tuyệt đối trên diện rộng nếu gây mỏi mắt và giữ phân cấp thị giác rõ ràng. Màu chữ chính nên sáng đủ, màu phụ giảm độ nổi nhưng vẫn đọc được. Card, border và trạng thái hover hoặc press cần có khác biệt tinh tế. Thiết kế tốt không chỉ đổi màu nền mà còn điều chỉnh toàn bộ hệ màu cho phù hợp ngữ cảnh tối.',
    category: 'ui-ux',
    difficulty: 'easy',
    estimatedMinutes: 12,
    keywords: ['contrast', 'background', 'text color', 'interaction', 'dark mode', 'visual hierarchy'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-008',
    title: 'Kiểm thử unit test và integration test',
    prompt:
      'So sánh unit test và integration test. Trình bày cách lựa chọn loại test phù hợp khi phát triển một màn hình mới.',
    sampleAnswer:
      'Unit test kiểm tra một đơn vị nhỏ như hàm, hook hoặc component độc lập. Integration test kiểm tra nhiều phần phối hợp, ví dụ component tương tác với navigation, provider hoặc form. Khi phát triển màn hình mới, nên unit test logic lọc, format dữ liệu và integration test các luồng người dùng quan trọng như nhập tìm kiếm, chọn item và mở chi tiết.',
    category: 'testing',
    difficulty: 'medium',
    estimatedMinutes: 18,
    keywords: ['unit test', 'integration test', 'hook', 'component', 'navigation', 'user flow'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-009',
    title: 'Nguyên tắc phân tách component',
    prompt:
      'Giải thích vì sao không nên viết toàn bộ UI trong một file screen. Nêu tiêu chí để tách component hợp lý mà không tạo abstraction dư thừa.',
    sampleAnswer:
      'Viết toàn bộ UI trong screen khiến file khó đọc, khó test và khó tái sử dụng. Nên tách component khi một phần UI có trách nhiệm rõ ràng, props ổn định hoặc lặp lại ở nhiều nơi. Tuy vậy không nên tách quá nhỏ chỉ để tăng số lượng file. Một component tốt nên có tên phản ánh vai trò, interface đơn giản và không phụ thuộc quá nhiều vào state bên ngoài.',
    category: 'architecture',
    difficulty: 'easy',
    estimatedMinutes: 14,
    keywords: ['screen', 'component', 'props', 'abstraction', 'reuse', 'responsibility'],
    rubric: CORE_RUBRIC,
  },
  {
    id: 'essay-010',
    title: 'Chiến lược cache dữ liệu với React Query',
    prompt:
      'Trình bày cách React Query hỗ trợ quản lý server state. Giải thích ý nghĩa của cache, stale time, refetch và mutation.',
    sampleAnswer:
      'React Query giúp quản lý dữ liệu từ server bằng cache, trạng thái loading, error, refetch và mutation. Cache giúp tái sử dụng dữ liệu đã tải, stale time xác định khi nào dữ liệu bị xem là cũ, refetch làm mới dữ liệu và mutation xử lý thao tác ghi. Chiến lược cache tốt giúp ứng dụng phản hồi nhanh, giảm request lặp lại và vẫn giữ dữ liệu đủ mới.',
    category: 'react-query',
    difficulty: 'hard',
    estimatedMinutes: 22,
    keywords: ['React Query', 'server state', 'cache', 'stale time', 'refetch', 'mutation'],
    rubric: CORE_RUBRIC,
  },
];
