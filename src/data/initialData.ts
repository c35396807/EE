import {
  Employee,
  Course,
  CheckinRecord,
  ExamQuestion,
  ExamAttendee,
  ReflectionReport,
  SatisfactionSurveyResponse,
  MenuDefinition,
  RolePermission,
  CourseNotice
} from '../types';

export const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'EMP001', empNo: 'A1001', name: '陳建志', department: '研發部軟體課', position: '資深工程師', email: 'chen.jc@company.com', role: 'User', barcode: 'A1001' },
  { id: 'EMP002', empNo: 'A1002', name: '林雅婷', department: '研發部軟體課', position: '軟體工程師', email: 'lin.yt@company.com', role: 'User', barcode: 'A1002' },
  { id: 'EMP003', empNo: 'A1003', name: '張家豪', department: '研發部硬體課', position: '硬體工程師', email: 'chang.jh@company.com', role: 'User', barcode: 'A1003' },
  { id: 'EMP004', empNo: 'A1004', name: '黃俊傑', department: '品保部測試課', position: '品保組長', email: 'huang.jj@company.com', role: 'SectionManager', barcode: 'A1004' },
  { id: 'EMP005', empNo: 'A1005', name: '李佩玲', department: '研發部軟體課', position: '軟體課長', email: 'lee.pl@company.com', role: 'SectionManager', barcode: 'A1005' },
  { id: 'EMP006', empNo: 'A1006', name: '王宗翰', department: '研發處', position: '研發部經理', email: 'wang.th@company.com', role: 'DeptManager', barcode: 'A1006' },
  { id: 'EMP007', empNo: 'A1007', name: '張欣雯', department: '人力資源處', position: '人資主任', email: 'hsinwen.chang@company.com', role: 'HR', barcode: 'A1007' },
  { id: 'EMP008', empNo: 'A1008', name: '郭正雄', department: '總經理室', position: '總經理', email: 'kuo.ch@company.com', role: 'GeneralManager', barcode: 'A1008' },
  { id: 'EMP009', empNo: 'A1009', name: '系統管理員', department: '資訊處', position: '系統管理員', email: 'admin@company.com', role: 'Admin', barcode: 'A1009' },
  { id: 'EMP010', empNo: 'A1010', name: '趙子豪', department: '營運企劃部', position: '專案經理', email: 'chao.th@company.com', role: 'User', barcode: 'A1010' },
  { id: 'EMP011', empNo: 'A1011', name: '許美華', department: '業務行銷部', position: '資深專員', email: 'hsu.mh@company.com', role: 'User', barcode: 'A1011' },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'CRS2026-001',
    code: 'EDU-2026-001',
    name: 'ASP.NET 企業級系統架構與資訊安全防護實務',
    date: '2026-09-10',
    startTime: '09:00',
    endTime: '16:00',
    location: '企業總部 7F 第一多功能階梯教室',
    mode: '內訓',
    category: '資訊安全',
    instructor: '張志遠 資深資安顧問 (台灣資安協會)',
    requireExam: true,
    requireReport: true,
    notes: '請參訓同仁自備筆記型電腦並安裝 Visual Studio 開發環境與 IIS 測試站台。',
    attachments: [
      { name: 'ASP.NET_資安課程簽呈核准本.pdf', size: '1.4 MB', type: 'application/pdf', uploadTime: '2026-08-20 14:30' },
      { name: '2026年度資訊安全內訓實施計畫書.docx', size: '640 KB', type: 'application/msword', uploadTime: '2026-08-21 10:15' }
    ],
    targetEmployeeIds: ['EMP001', 'EMP002', 'EMP003', 'EMP004', 'EMP005', 'EMP010'],
    createdAt: '2026-08-20 10:00'
  },
  {
    id: 'CRS2026-002',
    code: 'EDU-2026-002',
    name: '中階主管領導力發展與跨部門溝通工作坊',
    date: '2026-09-18',
    startTime: '13:30',
    endTime: '17:30',
    location: '企管培訓中心 3F 研討室A',
    mode: '外訓',
    category: '通識管理',
    instructor: '陳美娟 教授 (管理顧問研究所)',
    requireExam: false,
    requireReport: true,
    notes: '本課程包含實務個案演練與情境模擬分組討論，請準時出席。',
    attachments: [
      { name: '領導力工作坊開課簽呈.pdf', size: '980 KB', type: 'application/pdf', uploadTime: '2026-08-22 09:00' }
    ],
    targetEmployeeIds: ['EMP004', 'EMP005', 'EMP006', 'EMP010', 'EMP011'],
    createdAt: '2026-08-22 09:00'
  },
  {
    id: 'CRS2026-003',
    code: 'EDU-2026-003',
    name: 'ISO 27001:2022 資訊安全管理系統內部稽核員訓練',
    date: '2026-09-25',
    startTime: '09:00',
    endTime: '17:00',
    location: '國際會議廳 B廳',
    mode: '內訓',
    category: '品質安全',
    instructor: '國際驗證機構 主任稽核員',
    requireExam: true,
    requireReport: true,
    notes: '課後具備正式測驗，合格者將發予內部稽核員證書。',
    attachments: [
      { name: 'ISO27001內稽員訓練開課報核表.pdf', size: '2.1 MB', type: 'application/pdf', uploadTime: '2026-08-24 16:20' }
    ],
    targetEmployeeIds: ['EMP001', 'EMP002', 'EMP004', 'EMP005', 'EMP006', 'EMP007'],
    createdAt: '2026-08-24 16:00'
  }
];

export const INITIAL_CHECKINS: CheckinRecord[] = [
  { id: 'CHK001', courseId: 'CRS2026-001', empNo: 'A1001', empName: '陳建志', department: '研發部軟體課', checkinTime: '2026-09-10 08:48:22', device: '條碼槍 (Scanner-01)' },
  { id: 'CHK002', courseId: 'CRS2026-001', empNo: 'A1002', empName: '林雅婷', department: '研發部軟體課', checkinTime: '2026-09-10 08:52:14', device: '條碼槍 (Scanner-01)' },
  { id: 'CHK003', courseId: 'CRS2026-001', empNo: 'A1004', empName: '黃俊傑', department: '品保部測試課', checkinTime: '2026-09-10 08:55:40', device: '條碼槍 (Scanner-01)' },
  { id: 'CHK004', courseId: 'CRS2026-001', empNo: 'A1005', empName: '李佩玲', department: '研發部軟體課', checkinTime: '2026-09-10 08:58:05', device: '條碼槍 (Scanner-01)' },
];

export const INITIAL_QUESTIONS: ExamQuestion[] = [
  {
    id: 'Q001',
    courseId: 'CRS2026-001',
    type: '是非',
    questionText: '在 ASP.NET WebForm 中，ViewState 機制預設會加密傳輸，因此可直接存放未經雜湊的使用者密碼與信用卡機密？',
    options: ['O (正確)', 'X (錯誤)'],
    correctAnswer: 'X',
    score: 20,
    explanation: 'ViewState 預設為 Base64 編碼而非高強度加密，機密資訊不可放置於 ViewState。'
  },
  {
    id: 'Q002',
    courseId: 'CRS2026-001',
    type: '選擇',
    questionText: '防範 SQL Injection 隱碼攻擊的最有效且標準的後端資料庫操作寫法為下列何者？',
    options: [
      'A. 字串直接串接 SQL (String Concatenation)',
      'B. 使用參數化查詢 SqlCommand.Parameters.AddWithValue (Parameterized Query)',
      'C. 僅在前端 JavaScript 阻擋單引號',
      'D. 將資料庫帳號賦予最高管理者 sa 權限'
    ],
    correctAnswer: 'B',
    score: 25,
    explanation: '必須使用參數化查詢或 ORM，將資料與指令嚴格分離。'
  },
  {
    id: 'Q003',
    courseId: 'CRS2026-001',
    type: '選擇',
    questionText: 'ASP.NET 網頁生命週期中，若要首次載入時初始化資料且避免 PostBack 重複綁定，應使用哪一個判斷式？',
    options: [
      'A. If IsPostBack Then',
      'B. If Not IsPostBack Then',
      'C. If Request.HttpMethod = "POST" Then',
      'D. If Session("User") Is Nothing Then'
    ],
    correctAnswer: 'B',
    score: 25,
    explanation: 'If Not IsPostBack 常用於 Page_Load 進行第一次資料載入。'
  },
  {
    id: 'Q004',
    courseId: 'CRS2026-001',
    type: '是非',
    questionText: 'XSS (跨站腳本攻擊) 可以藉由在輸出動態字串時進行 HttpUtility.HtmlEncode 編碼來有效防堵？',
    options: ['O (正確)', 'X (錯誤)'],
    correctAnswer: 'O',
    score: 30,
    explanation: 'HtmlEncode 能將 <、>、"、& 等特殊 HTML 標籤字符轉為安全實體代碼。'
  },
];

export const INITIAL_EXAM_ATTENDEES: ExamAttendee[] = [
  { id: 'EXM001', courseId: 'CRS2026-001', employeeId: 'EMP001', empNo: 'A1001', name: '陳建志', department: '研發部軟體課', status: '及格', score: 95, completedAt: '2026-09-10 16:30' },
  { id: 'EXM002', courseId: 'CRS2026-001', employeeId: 'EMP002', empNo: 'A1002', name: '林雅婷', department: '研發部軟體課', status: '及格', score: 85, completedAt: '2026-09-10 16:35' },
  { id: 'EXM003', courseId: 'CRS2026-001', employeeId: 'EMP003', empNo: 'A1003', name: '張家豪', department: '研發部硬體課', status: '未測驗' },
  { id: 'EXM004', courseId: 'CRS2026-001', employeeId: 'EMP004', empNo: 'A1004', name: '黃俊傑', department: '品保部測試課', status: '及格', score: 90, completedAt: '2026-09-10 16:25' },
  { id: 'EXM005', courseId: 'CRS2026-001', employeeId: 'EMP005', empNo: 'A1005', name: '李佩玲', department: '研發部軟體課', status: '及格', score: 100, completedAt: '2026-09-10 16:20' },
];

export const INITIAL_REFLECTIONS: ReflectionReport[] = [
  {
    id: 'RPT-2026-001',
    courseId: 'CRS2026-001',
    courseName: 'ASP.NET 企業級系統架構與資訊安全防護實務',
    authorEmpNo: 'A1001',
    authorName: '陳建志',
    authorDept: '研發部軟體課',
    writeDate: '2026-09-11',
    keyTakeaways: '深入瞭解 OWASP Top 10 在 ASP.NET WebForm 環境下的攻擊手 holy 與縱深防禦策略，特別是參數化查詢 (SqlParameter) 與 ViewStateMAC 加密防護、CSRF Token 驗證機制。',
    workApplicationPlan: '1. 針對目前既有舊系統進行 SQL Injection 與 XSS 安全掃描與程式碼重構。\n2. 在新開發的模組中全面導入 Anti-CSRF Token 與安全 Header 規範。',
    improvementSuggestions: '建議未來可增加實機滲透測試攻防實戰演練環節，讓同仁實際體驗攻擊與修補的過程。',
    overallScore: 92,
    currentStepIndex: 2, // 停在人資(欣雯)
    approvalStatus: '簽核中',
    steps: [
      {
        level: '單位主管（課級）',
        approverName: '李佩玲',
        approverTitle: '軟體課長',
        status: '已核准',
        comment: '建志撰寫詳實，提出的既有系統資安重構計畫非常切合課內目前目標，准予備查並請列入Q4改善指標。',
        approvedAt: '2026-09-12 10:15',
        stampCode: '李佩玲 (課長核准)'
      },
      {
        level: '部門主管（理級）',
        approverName: '王宗翰',
        approverTitle: '研發部經理',
        status: '已核准',
        comment: '同意課長意見，請於下週研發主管會議提出資安重構時程排程。',
        approvedAt: '2026-09-13 14:40',
        stampCode: '王宗翰 (經理核准)'
      },
      {
        level: '人資（欣雯）',
        approverName: '張欣雯',
        approverTitle: '人資主任',
        status: '待簽核',
        comment: '',
      },
      {
        level: '總經理',
        approverName: '郭正雄',
        approverTitle: '總經理',
        status: '未到達',
        comment: '',
      }
    ]
  },
  {
    id: 'RPT-2026-002',
    courseId: 'CRS2026-001',
    courseName: 'ASP.NET 企業級系統架構與資訊安全防護實務',
    authorEmpNo: 'A1002',
    authorName: '林雅婷',
    authorDept: '研發部軟體課',
    writeDate: '2026-09-11',
    keyTakeaways: '學習到安全 Session 管理、Cookie 屬性設定 (HttpOnly, Secure, SameSite) 以及檔案上傳白名單副檔名檢查與內容二進位驗證。',
    workApplicationPlan: '檢視檔案上傳元件，移除黑名單比對並改為白名單副檔名加 MIME Type 檢驗。',
    improvementSuggestions: '教材內容豐富且實用，希望講義可提供電子版複習。',
    overallScore: 88,
    currentStepIndex: 4, // 已全部完成
    approvalStatus: '已核准',
    steps: [
      {
        level: '單位主管（課級）',
        approverName: '李佩玲',
        approverTitle: '軟體課長',
        status: '已核准',
        comment: '內容具體切中重點，同意結案。',
        approvedAt: '2026-09-12 09:30',
        stampCode: '李佩玲 (課長核准)'
      },
      {
        level: '部門主管（理級）',
        approverName: '王宗翰',
        approverTitle: '研發部經理',
        status: '已核准',
        comment: '核准。',
        approvedAt: '2026-09-12 16:00',
        stampCode: '王宗翰 (經理核准)'
      },
      {
        level: '人資（欣雯）',
        approverName: '張欣雯',
        approverTitle: '人資主任',
        status: '已核准',
        comment: '心得與上課時數已登錄人事教育訓練履歷系統。',
        approvedAt: '2026-09-13 11:20',
        stampCode: '張欣雯 (人資核准)'
      },
      {
        level: '總經理',
        approverName: '郭正雄',
        approverTitle: '總經理',
        status: '已核准',
        comment: '閱。鼓勵同仁持續精進專業技能。',
        approvedAt: '2026-09-14 15:10',
        stampCode: '郭正雄 (總經理決行)'
      }
    ]
  }
];

export const INITIAL_SURVEYS: SatisfactionSurveyResponse[] = [
  {
    id: 'SURV001',
    courseId: 'CRS2026-001',
    employeeId: 'EMP001',
    empNo: 'A1001',
    empName: '陳建志',
    submittedAt: '2026-09-10 16:45',
    q1_needMatch: 5,
    q2_instructorSkill: 5,
    q3_materialUtility: 5,
    q4_timeArrangement: 4,
    q5_workHelp: 5,
    q6_overallRating: 5,
    comments: '講師授課專業，案例生動且非常切合目前公司開發實務！'
  },
  {
    id: 'SURV002',
    courseId: 'CRS2026-001',
    employeeId: 'EMP002',
    empNo: 'A1002',
    empName: '林雅婷',
    submittedAt: '2026-09-10 16:48',
    q1_needMatch: 5,
    q2_instructorSkill: 4,
    q3_materialUtility: 5,
    q4_timeArrangement: 4,
    q5_workHelp: 5,
    q6_overallRating: 5,
    comments: '收穫良多，希望未來能多開類似的架構進階課程。'
  },
  {
    id: 'SURV003',
    courseId: 'CRS2026-001',
    employeeId: 'EMP004',
    empNo: 'A1004',
    empName: '黃俊傑',
    submittedAt: '2026-09-10 16:50',
    q1_needMatch: 4,
    q2_instructorSkill: 5,
    q3_materialUtility: 4,
    q4_timeArrangement: 5,
    q5_workHelp: 4,
    q6_overallRating: 5,
    comments: '對於品保端在測試安全性漏洞有非常實質的幫助。'
  },
  {
    id: 'SURV004',
    courseId: 'CRS2026-001',
    employeeId: 'EMP005',
    empNo: 'A1005',
    empName: '李佩玲',
    submittedAt: '2026-09-10 16:52',
    q1_needMatch: 5,
    q2_instructorSkill: 5,
    q3_materialUtility: 5,
    q4_timeArrangement: 5,
    q5_workHelp: 5,
    q6_overallRating: 5,
    comments: '講師解說清晰，會帶領課內同仁落實防護措施。'
  }
];

export const INITIAL_NOTICES: CourseNotice[] = [
  {
    id: 'NTC001',
    courseId: 'CRS2026-001',
    subject: '【開課通知】ASP.NET 企業級系統架構與資訊安全防護實務',
    content: '各位同仁您好：\n您已被指派參加「ASP.NET 企業級系統架構與資訊安全防護實務」教育訓練課程。\n時間：2026-09-10 09:00 ~ 16:00\n地點：總部大樓 302 電腦教室\n請準時攜帶員工識別證刷卡簽到，課後將進行線上測驗與撰寫心得報告。\n人資處 敬啟',
    sentAt: '2026-09-01 10:00',
    recipientCount: 6,
    status: '已寄發'
  }
];

export const MENU_DEFINITIONS: MenuDefinition[] = [
  {
    id: 'menu_course',
    name: '課程管理',
    iconName: 'BookOpen',
    subMenus: [
      {
        id: 'CourseCreate',
        name: '課程建立',
        aspxFile: 'CourseCreate.aspx',
        vbFile: 'CourseCreate.aspx.vb',
        description: '建立新課程、設定課程日期時間地點、內外訓方式、參訓人員、測驗與心得報告要求及附件上傳',
        sectionNo: '1-1'
      },
      {
        id: 'CourseNotice',
        name: '課程通知',
        aspxFile: 'CourseNotice.aspx',
        vbFile: 'CourseNotice.aspx.vb',
        description: '發送開課 Email 通知給參訓學員，包含課程名稱、時間、地點、注意事項',
        sectionNo: '1-2'
      }
    ]
  },
  {
    id: 'menu_checkin',
    name: '簽到管理',
    iconName: 'QrCode',
    subMenus: [
      {
        id: 'ClassCheckin',
        name: '上課簽到',
        aspxFile: 'ClassCheckin.aspx',
        vbFile: 'ClassCheckin.aspx.vb',
        description: '現場刷個人工號條碼快速簽到，即時顯示姓名與簽到時間',
        sectionNo: '2-1'
      },
      {
        id: 'CheckinStats',
        name: '簽到結果統計',
        aspxFile: 'CheckinStats.aspx',
        vbFile: 'CheckinStats.aspx.vb',
        description: '後台查詢當下簽到狀況：應到人數、實到人數、簽到時間明細及未到人員清單',
        sectionNo: '2-2'
      }
    ]
  },
  {
    id: 'menu_exam',
    name: '測驗管理',
    iconName: 'ClipboardCheck',
    subMenus: [
      {
        id: 'ExamQuestions',
        name: '測驗考題建立',
        aspxFile: 'ExamQuestions.aspx',
        vbFile: 'ExamQuestions.aspx.vb',
        description: '針對課程建立測驗題目（是非題、選擇題、配分、標準解答）',
        sectionNo: '3-1'
      },
      {
        id: 'ExamRoster',
        name: '測驗名單建立',
        aspxFile: 'ExamRoster.aspx',
        vbFile: 'ExamRoster.aspx.vb',
        description: '建立對應課程的受測人員名單、成績登記與測驗進度維護',
        sectionNo: '3-2'
      }
    ]
  },
  {
    id: 'menu_reflection',
    name: '心得管理',
    iconName: 'FileText',
    subMenus: [
      {
        id: 'ReflectionWrite',
        name: '心得撰寫',
        aspxFile: 'ReflectionWrite.aspx',
        vbFile: 'ReflectionWrite.aspx.vb',
        description: '針對課程上課結果填寫心得報告，包含重點收穫、工作應用計畫、改善建議',
        sectionNo: '4-1'
      },
      {
        id: 'ReflectionQuery',
        name: '心得查詢',
        aspxFile: 'ReflectionQuery.aspx',
        vbFile: 'ReflectionQuery.aspx.vb',
        description: '查詢個人與同仁的心得報告內容及主管簽核進度',
        sectionNo: '4-2'
      }
    ]
  },
  {
    id: 'menu_approval',
    name: '簽核管理',
    iconName: 'CheckSquare',
    subMenus: [
      {
        id: 'ApprovalWorkflow',
        name: '簽核作業',
        aspxFile: 'ApprovalWorkflow.aspx',
        vbFile: 'ApprovalWorkflow.aspx.vb',
        description: '四級主管循序簽核：單位主管(課級) → 部門主管(理級) → 人資(欣雯) → 總經理',
        sectionNo: '5-1'
      }
    ]
  },
  {
    id: 'menu_satisfaction',
    name: '滿意度調查',
    iconName: 'Smile',
    subMenus: [
      {
        id: 'SatisfactionSurvey',
        name: '滿意度調查',
        aspxFile: 'SatisfactionSurvey.aspx',
        vbFile: 'SatisfactionSurvey.aspx.vb',
        description: '參訓人員填寫 6 大維度 1~5 分評估問卷與回饋建議',
        sectionNo: '6-1'
      }
    ]
  },
  {
    id: 'menu_report',
    name: '報表管理',
    iconName: 'BarChart3',
    subMenus: [
      {
        id: 'SatisfactionReport',
        name: '課程滿意度',
        aspxFile: 'SatisfactionReport.aspx',
        vbFile: 'SatisfactionReport.aspx.vb',
        description: '統計分析課程滿意度問卷結果，呈現各維度平均分數與指標',
        sectionNo: '7-1'
      },
      {
        id: 'PdfExport',
        name: 'PDF 文件產出',
        aspxFile: 'PdfExport.aspx',
        vbFile: 'PdfExport.aspx.vb',
        description: '簽核完成後自動產生包含公文簽章與完整記錄的教育訓練結案 PDF 報告',
        sectionNo: '7-2'
      }
    ]
  },
  {
    id: 'menu_system',
    name: '系統管理',
    iconName: 'Shield',
    subMenus: [
      {
        id: 'PermissionManage',
        name: '權限管理',
        aspxFile: 'PermissionManage.aspx',
        vbFile: 'PermissionManage.aspx.vb',
        description: '設定各層級角色與使用者對各選單功能的存取權限',
        sectionNo: '8-1'
      }
    ]
  }
];

export const INITIAL_ROLE_PERMISSIONS: RolePermission[] = [
  {
    roleKey: 'Admin',
    roleName: '系統管理員',
    description: '具備系統所有模組與設定之最高管理權限',
    menuPermissions: [
      'CourseCreate', 'CourseNotice', 'ClassCheckin', 'CheckinStats',
      'ExamQuestions', 'ExamRoster', 'ReflectionWrite', 'ReflectionQuery',
      'ApprovalWorkflow', 'SatisfactionSurvey', 'SatisfactionReport',
      'PdfExport', 'PermissionManage'
    ]
  },
  {
    roleKey: 'GeneralManager',
    roleName: '總經理 (決行)',
    description: '最終簽核決行主管、報表查閱、全院統計與 PDF 下載',
    menuPermissions: [
      'CourseNotice', 'CheckinStats', 'ReflectionQuery',
      'ApprovalWorkflow', 'SatisfactionReport', 'PdfExport'
    ]
  },
  {
    roleKey: 'HR',
    roleName: '人資（欣雯）/ 主辦人資',
    description: '主辦訓練、開課通知、簽到管理、考題名單、人資審核、報表與 PDF 結案產出',
    menuPermissions: [
      'CourseCreate', 'CourseNotice', 'ClassCheckin', 'CheckinStats',
      'ExamQuestions', 'ExamRoster', 'ReflectionQuery', 'ApprovalWorkflow',
      'SatisfactionReport', 'PdfExport'
    ]
  },
  {
    roleKey: 'DeptManager',
    roleName: '部門主管（理級）',
    description: '部門經理，負責審核二級心得簽核、同仁出勤與心得查詢',
    menuPermissions: [
      'CheckinStats', 'ReflectionQuery', 'ApprovalWorkflow', 'SatisfactionReport', 'PdfExport'
    ]
  },
  {
    roleKey: 'SectionManager',
    roleName: '單位主管（課級）',
    description: '基層課長，負責初級心得簽核、課內同仁出勤狀況',
    menuPermissions: [
      'ClassCheckin', 'CheckinStats', 'ReflectionWrite', 'ReflectionQuery', 'ApprovalWorkflow', 'SatisfactionSurvey'
    ]
  },
  {
    roleKey: 'User',
    roleName: '一般學員 / 員工',
    description: '參訓簽到、課後測驗、心得撰寫、心得查詢、滿意度問卷填寫',
    menuPermissions: [
      'ClassCheckin', 'ReflectionWrite', 'ReflectionQuery', 'SatisfactionSurvey'
    ]
  }
];
