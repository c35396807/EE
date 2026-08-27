export interface Employee {
  id: string;
  empNo: string;
  name: string;
  department: string;
  position: string;
  email: string;
  role: 'User' | 'SectionManager' | 'DeptManager' | 'HR' | 'GeneralManager' | 'Admin';
  barcode: string;
}

export type CourseCategory = '專業技術' | '通識管理' | '品質安全' | '資訊安全' | '法規遵循' | '新人培訓';
export type TeachingMode = '內訓' | '外訓';

export interface Course {
  id: string;
  code: string;
  name: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  mode: TeachingMode;
  category: CourseCategory;
  instructor: string;
  requireExam: boolean;
  requireReport: boolean;
  notes: string;
  attachments: { name: string; size: string; type: string; uploadTime: string }[];
  targetEmployeeIds: string[];
  createdAt: string;
}

export interface CheckinRecord {
  id: string;
  courseId: string;
  empNo: string;
  empName: string;
  department: string;
  checkinTime: string;
  device: string;
}

export type QuestionType = '是非' | '選擇';

export interface ExamQuestion {
  id: string;
  courseId: string;
  type: QuestionType;
  questionText: string;
  options: string[]; // for 選擇題
  correctAnswer: string; // "O"/"X" or "A"/"B"/"C"/"D"
  score: number;
  explanation?: string;
}

export interface ExamAttendee {
  id: string;
  courseId: string;
  employeeId: string;
  empNo: string;
  name: string;
  department: string;
  status: '未測驗' | '已完成' | '及格' | '不及格';
  score?: number;
  completedAt?: string;
}

export type ApprovalLevel = 'SectionManager' | 'DeptManager' | 'HR' | 'GeneralManager' | 'Completed' | 'Rejected';

export interface ApprovalStep {
  level: '單位主管（課級）' | '部門主管（理級）' | '人資（欣雯）' | '總經理';
  approverName: string;
  approverTitle: string;
  status: '待簽核' | '已核准' | '已駁回' | '未到達';
  comment?: string;
  approvedAt?: string;
  stampCode?: string;
}

export interface ReflectionReport {
  id: string;
  courseId: string;
  courseName: string;
  authorEmpNo: string;
  authorName: string;
  authorDept: string;
  writeDate: string;
  keyTakeaways: string;
  workApplicationPlan: string;
  improvementSuggestions: string;
  overallScore: number;
  currentStepIndex: number; // 0=課級, 1=理級, 2=人資(欣雯), 3=總經理, 4=完成
  approvalStatus: '簽核中' | '已核准' | '已退回';
  steps: ApprovalStep[];
}

export interface SatisfactionSurveyResponse {
  id: string;
  courseId: string;
  employeeId: string;
  empNo: string;
  empName: string;
  submittedAt: string;
  q1_needMatch: number;      // 課程內容符合需求程度 1~5
  q2_instructorSkill: number; // 講師授課方式及表達能力 1~5
  q3_materialUtility: number; // 教材內容與實用性 1~5
  q4_timeArrangement: number; // 課程時間安排適當性 1~5
  q5_workHelp: number;        // 課程對工作上的幫助程度 1~5
  q6_overallRating: number;   // 整體滿意度 1~5
  comments: string;
}

export interface RolePermission {
  roleKey: string;
  roleName: string;
  description: string;
  menuPermissions: string[]; // menu page IDs
}

export interface CourseNotice {
  id: string;
  courseId: string;
  subject: string;
  content: string;
  sentAt: string;
  recipientCount: number;
  status: '草稿' | '已寄發';
}


export type PageId =
  | 'CourseCreate'
  | 'CourseNotice'
  | 'ClassCheckin'
  | 'CheckinStats'
  | 'ExamQuestions'
  | 'ExamRoster'
  | 'ReflectionWrite'
  | 'ReflectionQuery'
  | 'ApprovalWorkflow'
  | 'SatisfactionSurvey'
  | 'SatisfactionReport'
  | 'PdfExport'
  | 'PermissionManage';

export interface MenuDefinition {
  id: string;
  name: string;
  iconName: string;
  subMenus: {
    id: PageId;
    name: string;
    aspxFile: string;
    vbFile: string;
    description: string;
    sectionNo: string;
  }[];
}
