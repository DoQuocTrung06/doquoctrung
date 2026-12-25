import type { ArchiveProject, FeaturedProject } from '../../shared/types'

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'hotpot',
    code: '01',
    title: {
      vi: 'Hệ thống Nhà hàng Lẩu À la carte',
      en: 'Alacarte Hotpot Restaurant System',
    },
    category: {
      vi: 'Microservices',
      en: 'Microservices',
    },
    period: '09/2026 – 12/2026',
    role: {
      vi: 'Phát triển Backend, Phân tích nghiệp vụ, Kiểm thử',
      en: 'Backend Development, Business Analysis, Testing',
    },
    repoUrl: 'https://github.com/DoQuocTrung06/alacarte-hotpot-microservices',
    repoLabel: 'alacarte-hotpot-microservices',
    problem: {
      vi: 'Chuyển hóa quy trình vận hành thực tế tại Kichi-Kichi (order giờ cao điểm, hạn sử dụng nguyên liệu, đối soát thanh toán) thành hệ thống phân tán tách dịch vụ độc lập, tránh trùng lặp giao dịch qua webhook.',
      en: 'Translated real F&B operations from Kichi-Kichi (peak-hour ordering, expiry tracking, payment reconciliation) into decoupled microservices with duplicate-safe webhook handling.',
    },
    architecture: [
      'Frontend UI',
      'API Gateway',
      'Order · Payment · Promotion',
      'RabbitMQ Saga (4 workers)',
      'PostgreSQL',
      'Prometheus · Grafana',
    ],
    contributions: {
      vi: [
        'Phát triển 3 dịch vụ lõi (order, payment, promotion) và worker bất đồng bộ qua RabbitMQ Saga bằng Python, FastAPI, PostgreSQL và Docker.',
        'Tích hợp thanh toán tiền mặt, SePay VietQR và cơ chế Idempotency trả mã 409 khi phát hiện request trùng lặp.',
        'Khảo sát nghiệp vụ F&B, thiết kế luồng Quản lý Hạn sử dụng (HSD) và giao diện Báo cáo Doanh thu, Giá vốn, Khuyến mãi, Đánh giá.',
        'Kiểm thử tích hợp đa dịch vụ, đọc log Docker, debug luồng Frontend đến API đến Webhook đến Database và giám sát chỉ số qua Prometheus, Grafana.',
      ],
      en: [
        'Built 3 core services (order, payment, promotion) and async RabbitMQ Saga workers using Python, FastAPI, PostgreSQL, and Docker.',
        'Integrated cash payments, SePay VietQR, and Idempotency guards returning HTTP 409 on duplicate requests.',
        'Modeled expiry-date (HSD) inventory workflows from on-site F&B surveys and built UI views for revenue, cost, promotions, and reviews.',
        'Executed multi-service integration debugging across Frontend, API, Webhook, and Database with Docker logs, Prometheus, and Grafana.',
      ],
    },
    stack: ['Python', 'FastAPI', 'RabbitMQ', 'PostgreSQL', 'Docker', 'Prometheus', 'Grafana'],
    media: [
      {
        src: '/projects/hotpot/home.jpg',
        aspect: 'wide',
        caption: {
          vi: 'Trang chủ Khách hàng — Banner & Món Signature',
          en: 'Customer Home — Hero Banner & Signature Dishes',
        },
      },
      {
        src: '/projects/hotpot/tables.png',
        aspect: 'wide',
        caption: {
          vi: 'Quản lý Bàn ăn — Vai trò Phục vụ',
          en: 'Table Management — Waiter Workspace',
        },
      },
      {
        src: '/projects/hotpot/date-labels.png',
        aspect: 'wide',
        caption: {
          vi: 'In tem Date & HSD — Vai trò Bếp KDS',
          en: 'Expiry Date Label Printing — Kitchen KDS',
        },
      },
      {
        src: '/projects/hotpot/inventory.jpg',
        aspect: 'wide',
        caption: {
          vi: 'Quản lý Kho — Vai trò Quản lý Nhà hàng',
          en: 'Inventory Management — Manager Workspace',
        },
      },
      {
        src: '/projects/hotpot/promotions.png',
        aspect: 'wide',
        caption: {
          vi: 'Quản lý Khuyến mãi — Vai trò Marketing',
          en: 'Promotions Management — Marketing Workspace',
        },
      },
      {
        src: '/projects/hotpot/rbac.png',
        aspect: 'wide',
        caption: {
          vi: 'Tài khoản & Phân quyền — Quản trị Hệ thống',
          en: 'Accounts & RBAC — System Administrator',
        },
      },
    ],
  },
  {
    id: 'koin',
    code: '02',
    title: {
      vi: 'Koin — Chi tiêu & Quỹ nhóm',
      en: 'Koin — Expense & Group Fund',
    },
    category: {
      vi: 'PostgreSQL Concurrency',
      en: 'PostgreSQL Concurrency',
    },
    period: '10/2026 – 11/2026',
    role: {
      vi: 'Phát triển toàn bộ (Solo)',
      en: 'Sole Developer (Full-stack & Database)',
    },
    repoUrl: 'https://github.com/DoQuocTrung06/Koin-ExpenseTracker',
    repoLabel: 'Koin-ExpenseTracker',
    problem: {
      vi: 'Đảm bảo số dư quỹ nhóm không bị âm hoặc ghi trùng khi nhiều thành viên giao dịch đồng thời, mạng không ổn định hoặc tác vụ định kỳ chạy lại.',
      en: 'Prevent negative group-fund balances and duplicate entries under concurrent member withdrawals, unstable networks, and retried recurring jobs.',
    },
    architecture: [
      'Android (Java)',
      'Supabase Auth · REST',
      'PostgreSQL RPC (FOR UPDATE)',
      'WebSocket Realtime',
      'VietQR · PDF · CSV',
    ],
    contributions: {
      vi: [
        'Xây dựng ứng dụng Android (Java) kết nối Supabase (PostgreSQL, REST API, Storage, Auth), tích hợp VietQR và xuất báo cáo PDF, CSV.',
        'Đồng bộ biến động số dư thời gian thực cho các thành viên qua WebSocket.',
        'Áp dụng Idempotency key cho giao dịch định kỳ và Pessimistic Locking (SELECT ... FOR UPDATE) trên PostgreSQL để ngăn chặn race condition.',
        'Đang mở rộng thêm Optimistic Locking (cột version), lock_timeout chuẩn hóa lỗi tranh chấp và bài test đồng thời.',
      ],
      en: [
        'Developed an Android (Java) client connected to Supabase (PostgreSQL, REST API, Storage, Auth) with VietQR integration and PDF, CSV reporting.',
        'Synced group balance updates in real time using WebSocket.',
        'Applied idempotency keys for recurring entries and PostgreSQL Pessimistic Locking (SELECT ... FOR UPDATE) to prevent race conditions.',
        'Currently adding optimistic locking (version column), lock_timeout error handling, and concurrent withdrawal tests.',
      ],
    },
    stack: ['PostgreSQL', 'Supabase', 'Java Android', 'WebSocket', 'VietQR'],
    media: [
      {
        src: '/projects/koin/home.png',
        aspect: 'mobile',
        caption: {
          vi: 'Trang chủ Koin — Ví cá nhân và danh sách quỹ nhóm',
          en: 'Koin Home — Personal wallet and group fund list',
        },
      },
      {
        src: '/projects/koin/fund-detail.jpg',
        aspect: 'mobile',
        caption: {
          vi: 'Chi tiết quỹ nhóm và lịch sử giao dịch realtime',
          en: 'Group fund detail and real-time activity feed',
        },
      },
      {
        src: '/projects/koin/balance-history.png',
        aspect: 'mobile',
        caption: {
          vi: 'Biến động số dư và bộ lọc giao dịch',
          en: 'Balance history and transaction filters',
        },
      },
      {
        src: '/projects/koin/statement.png',
        aspect: 'mobile',
        caption: {
          vi: 'Báo cáo sao kê tài chính (xuất Excel, Web, CSV)',
          en: 'Financial statement report (Excel, Web, CSV export)',
        },
      },
      {
        src: '/projects/koin/profile-kyc.jpg',
        aspect: 'mobile',
        caption: {
          vi: 'Hồ sơ người dùng và định danh KYC',
          en: 'User profile and KYC verification',
        },
      },
    ],
    hasSimulator: true,
  },
  {
    id: 'mlp',
    code: '03',
    title: {
      vi: 'Tối ưu hóa mạng MLP — UCI Dry Bean',
      en: 'MLP Optimization — UCI Dry Bean',
    },
    category: {
      vi: 'Machine Learning',
      en: 'Machine Learning',
    },
    period: '11/2026',
    role: {
      vi: 'Thành viên nghiên cứu (Phụ trách Câu 1: MLP)',
      en: 'Research Team Member (Owner of MLP Study)',
    },
    repoUrl: 'https://github.com/DoQuocTrung06/dl-optimization-dry-bean-ettm1',
    repoLabel: 'dl-optimization-dry-bean-ettm1',
    problem: {
      vi: 'Đánh giá tốc độ hội tụ, độ ổn định và khả năng tổng quát hóa của mạng nơ-ron đa lớp khi thay đổi thuật toán tối ưu và kỹ thuật regularization trên dữ liệu bảng đa lớp.',
      en: 'Evaluate convergence speed, stability, and generalization of a multilayer perceptron across optimizers and regularization strategies on tabular multiclass data.',
    },
    architecture: [
      'UCI Dry Bean (13,543)',
      'Preprocessing',
      'PyTorch MLP (16 → 7)',
      '5 Optimizers',
      'L1 · L2 · Dropout · Early Stop',
    ],
    contributions: {
      vi: [
        'Huấn luyện mạng Multilayer Perceptron (MLP) bằng PyTorch trên 13.543 mẫu dữ liệu gồm 16 đặc trưng và 7 lớp phân loại.',
        'Thực nghiệm so sánh 5 thuật toán tối ưu: GD, SGD, Momentum, RMSprop và Adam.',
        'Đánh giá hiệu quả các kỹ thuật chống overfitting gồm L1, L2, Dropout và Early Stopping.',
      ],
      en: [
        'Trained a PyTorch Multilayer Perceptron on 13,543 samples with 16 numerical features across 7 classes.',
        'Benchmarked 5 optimization algorithms: GD, SGD, Momentum, RMSprop, and Adam.',
        'Evaluated regularization techniques including L1, L2, Dropout, and Early Stopping.',
      ],
    },
    stack: ['Python', 'PyTorch', 'scikit-learn'],
    media: [
      {
        src: '/projects/mlp/optimizer-comparison.png',
        aspect: 'wide',
        caption: {
          vi: 'So sánh 5 thuật toán tối ưu: GD, SGD, Momentum, RMSprop, Adam',
          en: 'Comparison of 5 optimizers: GD, SGD, Momentum, RMSprop, Adam',
        },
      },
      {
        src: '/projects/mlp/regularization-comparison.png',
        aspect: 'wide',
        caption: {
          vi: 'So sánh kỹ thuật chống overfitting: L1, L2, Dropout, Early Stopping',
          en: 'Regularization benchmark: L1, L2, Dropout, Early Stopping',
        },
      },
      {
        src: '/projects/mlp/confusion-matrix.png',
        aspect: 'wide',
        caption: {
          vi: 'Confusion Matrix trên tập kiểm thử (7 lớp UCI Dry Bean)',
          en: 'Test-set confusion matrix across 7 UCI Dry Bean classes',
        },
      },
    ],
  },
]

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    id: 'whiteboard',
    title: 'Magic Whiteboard',
    domain: {
      vi: 'WebSocket, IAM',
      en: 'WebSocket, IAM',
    },
    summary: {
      vi: 'Bảng vẽ cộng tác thời gian thực tích hợp đồng bộ nhiều client và cơ chế quản lý quyền truy cập.',
      en: 'Real-time collaborative whiteboard with multi-client state sync and identity access management.',
    },
    stack: ['WebSocket', 'IAM'],
    repoUrl: 'https://github.com/DoQuocTrung06/magic-whiteboard-iam',
  },
  {
    id: 'nqueens',
    title: 'N-Queens Solver (Task 1)',
    domain: {
      vi: 'Logic, Local Search',
      en: 'Logic, Local Search',
    },
    summary: {
      vi: 'Mã hóa bài toán N-Queens theo Propositional Logic (CNF, PySAT Glucose3) và tối ưu bằng Min-Conflicts theo OOP.',
      en: 'N-Queens modeled with Propositional Logic (CNF, PySAT Glucose3) and Min-Conflicts local search in OOP Python.',
    },
    stack: ['Python', 'PySAT', 'OOP'],
    repoUrl: 'https://github.com/DoQuocTrung06/classical-ai-solvers',
  },
  {
    id: 'cafe',
    title: 'Cafe Management MVC',
    domain: {
      vi: 'ASP.NET MVC',
      en: 'ASP.NET MVC',
    },
    summary: {
      vi: 'Ứng dụng web quản lý thực đơn, đơn hàng và vận hành quán cà phê xây dựng theo mô hình MVC.',
      en: 'Web application for coffee shop menu, order, and operations management built with ASP.NET MVC.',
    },
    stack: ['ASP.NET MVC', 'C#'],
    repoUrl: 'https://github.com/DoQuocTrung06/CafeManagementMVC',
  },
]
