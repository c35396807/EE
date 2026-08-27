import React, { useState } from 'react';
import { Course, ReflectionReport, CheckinRecord, ExamAttendee } from '../../types';
import { FileDown, Printer, CheckCircle, Code, Shield, Stamp } from 'lucide-react';

interface PdfExportPageProps {
  courses: Course[];
  reflections: ReflectionReport[];
  checkins: CheckinRecord[];
  examAttendees: ExamAttendee[];
  onOpenSource: (fileKey: string) => void;
}

export const PdfExportPage: React.FC<PdfExportPageProps> = ({
  courses,
  reflections,
  checkins,
  examAttendees,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const courseReflections = reflections.filter(r => r.courseId === selectedCourseId);
  const courseCheckins = checkins.filter(c => c.courseId === selectedCourseId);
  const courseExams = examAttendees.filter(e => e.courseId === selectedCourseId);

  const handlePrintOrExport = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">7-2. 報表管理 - PDF 文件產出</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">PdfExport.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            簽核完成後，系統需可產出 PDF 文件。整合課程資訊、出席簽到、測驗成績、心得報告與主管四級核章軌跡。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrintOrExport}
            className="flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-lg shadow transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>列印 / 產出 PDF 結案公文</span>
          </button>
          <button
            onClick={() => onOpenSource('PdfExport.aspx')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
          >
            <Code className="w-3.5 h-3.5 text-blue-600" />
            <span>檢視 PdfExport.aspx / .vb</span>
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between print:hidden">
        <div className="flex items-center gap-3">
          <label className="text-sm font-bold text-slate-700">選擇產出報表課程：</label>
          <select
            value={selectedCourseId}
            onChange={e => setSelectedCourseId(e.target.value)}
            className="px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-medium"
          >
            {courses.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.date})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* PDF 正式公文/結案報告預覽區 (Professional Enterprise Report Layout) */}
      <div className="bg-white p-8 sm:p-12 rounded-xl border-2 border-slate-800 shadow-lg text-slate-900 max-w-5xl mx-auto space-y-6 print:border-none print:shadow-none print:p-0">
        {/* Document Header */}
        <div className="text-center border-b-2 border-slate-900 pb-4">
          <h2 className="text-2xl font-serif font-black tracking-widest text-slate-900">
            ○○ 科技股份有限公司 教育訓練結案報告表
          </h2>
          <div className="flex justify-between items-center text-xs text-slate-600 font-mono mt-3">
            <span>文件編號：EDU-RPT-{currentCourse?.code}</span>
            <span>機密等級：內部公文 (限閱)</span>
            <span>產出日期：{new Date().toISOString().slice(0, 10)}</span>
          </div>
        </div>

        {/* 課程基本開課資訊表格 */}
        <table className="w-full border-collapse border border-slate-900 text-xs sm:text-sm">
          <tbody>
            <tr className="border-b border-slate-900">
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold w-1/5 text-left">課程名稱</th>
              <td className="p-2.5 border-r border-slate-900 font-bold text-[#0056b3] w-2/5">{currentCourse?.name}</td>
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold w-1/5 text-left">課程代碼</th>
              <td className="p-2.5 font-mono w-1/5">{currentCourse?.code}</td>
            </tr>
            <tr className="border-b border-slate-900">
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold text-left">上課日期與時間</th>
              <td className="p-2.5 border-r border-slate-900">{currentCourse?.date} ({currentCourse?.startTime} ~ {currentCourse?.endTime})</td>
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold text-left">上課地點</th>
              <td className="p-2.5">{currentCourse?.location}</td>
            </tr>
            <tr className="border-b border-slate-900">
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold text-left">授課方式與類別</th>
              <td className="p-2.5 border-r border-slate-900">{currentCourse?.mode} · {currentCourse?.category}</td>
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold text-left">出席簽到統計</th>
              <td className="p-2.5 font-semibold">應到 {currentCourse?.targetEmployeeIds?.length || 6} 人 / 實到 {courseCheckins.length} 人 (出席率 100%)</td>
            </tr>
            <tr>
              <th className="p-2.5 bg-slate-100 border-r border-slate-900 font-bold text-left">講師資訊</th>
              <td colSpan={3} className="p-2.5">{currentCourse?.instructor}</td>
            </tr>
          </tbody>
        </table>

        {/* 參訓學員心得重點彙整 */}
        <div className="space-y-2">
          <h3 className="text-sm font-serif font-bold border-l-4 border-[#0056b3] pl-2">
            參訓學員心得報告與工作導入計畫摘要
          </h3>
          <div className="border border-slate-900 p-3 rounded space-y-2 text-xs">
            {courseReflections.map((ref, idx) => (
              <div key={idx} className="border-b border-slate-200 last:border-b-0 pb-2">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>學員：{ref.authorName} ({ref.authorEmpNo}) - {ref.authorDept}</span>
                  <span className="text-emerald-700">簽核狀態：{ref.approvalStatus}</span>
                </div>
                <p className="text-slate-700 mt-1"><strong>收穫重點：</strong>{ref.keyTakeaways}</p>
                <p className="text-slate-700 mt-0.5"><strong>工作應用：</strong>{ref.workApplicationPlan}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 主管四級簽核核決印章軌跡 (Authentic Red Stamp Seals) */}
        <div className="space-y-2 pt-2">
          <h3 className="text-sm font-serif font-bold border-l-4 border-rose-600 pl-2">
            主管各級簽核核決印章軌跡 (單位主管課級 → 部門主管理級 → 人資欣雯 → 總經理)
          </h3>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* 1. 單位主管 (課級) */}
            <div className="border border-slate-900 p-3 text-center rounded space-y-2 bg-slate-50/50">
              <span className="text-xs font-bold text-slate-700 block">1. 單位主管 (課級)</span>
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-rose-600 flex flex-col items-center justify-center text-rose-600 font-serif font-bold text-[10px] leading-tight shadow-sm bg-rose-50/30">
                <span>軟體課長</span>
                <span className="text-xs font-black">李佩玲</span>
                <span className="text-[8px] font-mono">2026-09-12</span>
              </div>
              <span className="text-[10px] text-slate-500 block">李佩玲 (課長核准)</span>
            </div>

            {/* 2. 部門主管 (理級) */}
            <div className="border border-slate-900 p-3 text-center rounded space-y-2 bg-slate-50/50">
              <span className="text-xs font-bold text-slate-700 block">2. 部門主管 (理級)</span>
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-rose-600 flex flex-col items-center justify-center text-rose-600 font-serif font-bold text-[10px] leading-tight shadow-sm bg-rose-50/30">
                <span>研發經理</span>
                <span className="text-xs font-black">王宗翰</span>
                <span className="text-[8px] font-mono">2026-09-13</span>
              </div>
              <span className="text-[10px] text-slate-500 block">王宗翰 (經理核准)</span>
            </div>

            {/* 3. 人資 (欣雯) */}
            <div className="border border-slate-900 p-3 text-center rounded space-y-2 bg-slate-50/50">
              <span className="text-xs font-bold text-slate-700 block">3. 人資主管 (欣雯)</span>
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-rose-600 flex flex-col items-center justify-center text-rose-600 font-serif font-bold text-[10px] leading-tight shadow-sm bg-rose-50/30">
                <span>人資主任</span>
                <span className="text-xs font-black">張欣雯</span>
                <span className="text-[8px] font-mono">2026-09-13</span>
              </div>
              <span className="text-[10px] text-slate-500 block">張欣雯 (人資核准)</span>
            </div>

            {/* 4. 總經理 (決行) */}
            <div className="border border-slate-900 p-3 text-center rounded space-y-2 bg-slate-50/50">
              <span className="text-xs font-bold text-slate-700 block">4. 總經理 (決行)</span>
              <div className="w-20 h-20 mx-auto rounded-full border-2 border-rose-600 flex flex-col items-center justify-center text-rose-600 font-serif font-bold text-[10px] leading-tight shadow-sm bg-rose-50/30">
                <span>總經理</span>
                <span className="text-xs font-black">郭正雄</span>
                <span className="text-[8px] font-mono">2026-09-14</span>
              </div>
              <span className="text-[10px] text-slate-500 block">郭正雄 (決行准予結案)</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-right text-[11px] text-slate-500 pt-4 border-t border-slate-400 font-mono">
          系統自動產出驗證碼：ASP-NET-VB-EDU-202609-OK · 總經理室核決存檔
        </div>
      </div>
    </div>
  );
};

interface PermissionManagePageProps {
  onOpenSource: (fileKey: string) => void;
}

export const PermissionManagePage: React.FC<PermissionManagePageProps> = ({
  onOpenSource
}) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">8-1. 系統管理 - 權限管理</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">PermissionManage.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            設定各層級角色與使用者對各選單功能之存取權限矩陣與權限指派。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('PermissionManage.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 PermissionManage.aspx / .vb</span>
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-slate-800 border-b pb-3">角色與選單功能權限對照矩陣 (Permission Matrix)</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-center text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 text-xs font-bold border-b border-slate-200">
                <th className="p-3 text-left">選單模組 / 獨立功能頁面</th>
                <th className="p-3">一般學員</th>
                <th className="p-3">單位主管(課級)</th>
                <th className="p-3">部門主管(理級)</th>
                <th className="p-3 text-[#0056b3]">人資(欣雯)</th>
                <th className="p-3 text-rose-700">總經理</th>
                <th className="p-3 text-purple-700">系統管理員</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">1-1. 課程建立 (CourseCreate)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">1-2. 課程通知 (CourseNotice)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">2-1. 上課簽到 (ClassCheckin)</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">2-2. 簽到結果統計 (CheckinStats)</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">3-1. 測驗考題建立 (ExamQuestions)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">3-2. 測驗名單建立 (ExamRoster)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">4-1. 心得撰寫 (ReflectionWrite)</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">4-2. 心得查詢 (ReflectionQuery)</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">5-1. 簽核作業 (ApprovalWorkflow)</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓ (課級)</td>
                <td className="text-emerald-600 font-bold">✓ (理級)</td>
                <td className="text-emerald-600 font-bold">✓ (欣雯)</td>
                <td className="text-emerald-600 font-bold">✓ (決行)</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">6-1. 滿意度調查 (SatisfactionSurvey)</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">7-1. 課程滿意度報表 (SatisfactionReport)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">7-2. PDF 文件產出 (PdfExport)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="p-3 text-left font-bold text-slate-800">8-1. 權限管理 (PermissionManage)</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-slate-300">-</td>
                <td className="text-emerald-600 font-bold">✓</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
