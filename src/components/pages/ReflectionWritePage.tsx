import React, { useState } from 'react';
import { Course, Employee, ReflectionReport } from '../../types';
import { FileText, Send, CheckCircle2, Code, Clock, UserCheck, ShieldCheck } from 'lucide-react';

interface ReflectionWritePageProps {
  courses: Course[];
  currentUser: Employee;
  reflections: ReflectionReport[];
  onAddReflection: (report: ReflectionReport) => void;
  onOpenSource: (fileKey: string) => void;
}

export const ReflectionWritePage: React.FC<ReflectionWritePageProps> = ({
  courses,
  currentUser,
  reflections,
  onAddReflection,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');
  const [writeDate, setWriteDate] = useState(new Date().toISOString().slice(0, 10));
  const [keyTakeaways, setKeyTakeaways] = useState(
    '深入學習了 ASP.NET WebForm 安全防護機制，包含防範 SQL Injection 的參數化查詢實作、ViewState 加密與驗證機制、以及防止 XSS 與 CSRF 跨站攻擊的標準防範作法。'
  );
  const [workApplicationPlan, setWorkApplicationPlan] = useState(
    '1. 全面盤點目前維護中之老舊 WebForm 專案，將直接串接 SQL 之處全數改為 SqlParameter。\n2. 於新模組的敏感操作按鈕全面導入 Anti-CSRF Token 機制。'
  );
  const [improvementSuggestions, setImprovementSuggestions] = useState(
    '課程內容充實且貼近日常開發實務，希望未來能進一步開立微服務與容器化安全實作課程。'
  );
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyTakeaways.trim() || !workApplicationPlan.trim()) {
      alert('請填寫完整心得內容與工作應用計畫！');
      return;
    }

    const newReport: ReflectionReport = {
      id: `RPT-${Date.now().toString().slice(-6)}`,
      courseId: selectedCourseId,
      courseName: currentCourse.name,
      authorEmpNo: currentUser.empNo,
      authorName: currentUser.name,
      authorDept: currentUser.department,
      writeDate,
      keyTakeaways,
      workApplicationPlan,
      improvementSuggestions,
      overallScore: 90,
      currentStepIndex: 0, // 送出後停在第 0 關：單位主管 (課級)
      approvalStatus: '簽核中',
      steps: [
        {
          level: '單位主管（課級）',
          approverName: '李佩玲',
          approverTitle: '軟體課長',
          status: '待簽核'
        },
        {
          level: '部門主管（理級）',
          approverName: '王宗翰',
          approverTitle: '研發部經理',
          status: '未到達'
        },
        {
          level: '人資（欣雯）',
          approverName: '張欣雯',
          approverTitle: '人資主任',
          status: '未到達'
        },
        {
          level: '總經理',
          approverName: '郭正雄',
          approverTitle: '總經理',
          status: '未到達'
        }
      ]
    };

    onAddReflection(newReport);
    setSubmittedSuccess(true);
    setTimeout(() => setSubmittedSuccess(false), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">4-1. 心得管理 - 心得撰寫</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">ReflectionWrite.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            針對課程上課結果撰寫心得報告。心得報告資料欄位包含：課程名稱、撰寫人員、撰寫日期、心得內容。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('ReflectionWrite.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 ReflectionWrite.aspx / .vb</span>
        </button>
      </div>

      {submittedSuccess && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">
            ✅ 心得報告已成功送出！系統已自動派案進入四級簽核流程：單位主管（課級） → 部門主管（理級） → 人資（欣雯） → 總經理。
          </span>
        </div>
      )}

      {/* 簽核流程指引步驟條 */}
      <div className="bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-4 rounded-xl shadow-sm">
        <span className="text-xs font-bold text-amber-300 tracking-wider">心得報告送出後自動依序流向四級簽核：</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 text-xs">
          <div className="bg-white/10 p-2 rounded border border-white/20">
            <span className="text-blue-200 block">第 1 關</span>
            <span className="font-bold">單位主管（課級）</span>
          </div>
          <div className="bg-white/10 p-2 rounded border border-white/20">
            <span className="text-blue-200 block">第 2 關</span>
            <span className="font-bold">部門主管（理級）</span>
          </div>
          <div className="bg-white/10 p-2 rounded border border-white/20">
            <span className="text-amber-200 block">第 3 關</span>
            <span className="font-bold text-amber-300">人資（欣雯）</span>
          </div>
          <div className="bg-white/10 p-2 rounded border border-white/20">
            <span className="text-blue-200 block">第 4 關</span>
            <span className="font-bold">總經理 (決行)</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
        <h2 className="text-base font-bold text-slate-800 border-b pb-3 flex items-center gap-2">
          <FileText className="w-5 h-5 text-[#0056b3]" />
          <span>心得報告欄位資料填寫</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* 課程名稱 */}
          <div className="md:col-span-6">
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              課程名稱 <span className="text-rose-500">*</span>
            </label>
            <select
              value={selectedCourseId}
              onChange={e => setSelectedCourseId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 font-medium"
            >
              {courses.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.date})
                </option>
              ))}
            </select>
          </div>

          {/* 撰寫人員 */}
          <div className="md:col-span-3">
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              撰寫人員 (Author) <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              readOnly
              value={`${currentUser.name} (${currentUser.empNo})`}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-100 border border-slate-300 rounded-lg text-slate-700 font-bold"
            />
          </div>

          {/* 撰寫日期 */}
          <div className="md:col-span-3">
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              撰寫日期 (Date) <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              required
              value={writeDate}
              onChange={e => setWriteDate(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white font-medium"
            />
          </div>

          {/* 心得內容 1: 核心收穫與重點摘要 */}
          <div className="md:col-span-12">
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              1. 課程主要核心收穫與重點摘要 (心得內容) <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={keyTakeaways}
              onChange={e => setKeyTakeaways(e.target.value)}
              placeholder="請詳述本次課程所學到的核心知識、觀念與技術重點..."
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
          </div>

          {/* 心得內容 2: 對工作之具體應用計畫 */}
          <div className="md:col-span-12">
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              2. 對於後續工作之具體應用與導入計畫 <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              rows={3}
              value={workApplicationPlan}
              onChange={e => setWorkApplicationPlan(e.target.value)}
              placeholder="請說明如何將本課程所學知識應用於目前或未來業務，並列出具體改善指標..."
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 leading-relaxed"
            />
          </div>

          {/* 心得內容 3: 改善建議 */}
          <div className="md:col-span-12">
            <label className="block text-sm font-bold text-slate-700 mb-1.5">
              3. 改善建議或未來培訓需求
            </label>
            <textarea
              rows={2}
              value={improvementSuggestions}
              onChange={e => setImprovementSuggestions(e.target.value)}
              placeholder="請填寫對本課程內容、師資或後續進階培訓之建議..."
              className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-slate-200 flex items-center justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-[#0056b3] hover:bg-[#004494] text-white text-sm font-bold rounded-lg shadow transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>確認送出心得報告 (送交課級主管審核)</span>
          </button>
        </div>
      </form>
    </div>
  );
};

interface ReflectionQueryPageProps {
  reflections: ReflectionReport[];
  onOpenSource: (fileKey: string) => void;
}

export const ReflectionQueryPage: React.FC<ReflectionQueryPageProps> = ({
  reflections,
  onOpenSource
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedReport, setSelectedReport] = useState<ReflectionReport | null>(reflections[0] || null);

  const filtered = reflections.filter(r => {
    const matchStatus = statusFilter === 'ALL' || r.approvalStatus === statusFilter;
    const matchSearch =
      r.authorName.includes(searchTerm) ||
      r.authorEmpNo.includes(searchTerm) ||
      r.courseName.includes(searchTerm) ||
      r.keyTakeaways.includes(searchTerm);
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">4-2. 心得管理 - 心得查詢</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">ReflectionQuery.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            查詢同仁與個人所撰寫之心得報告、當前四級簽核進度與主管核准批註。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('ReflectionQuery.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 ReflectionQuery.aspx / .vb</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="flex-1 w-full">
          <input
            type="text"
            placeholder="🔍 搜尋撰寫人員、工號、課程名稱或關鍵字..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white"
          />
        </div>
        <div className="w-full sm:w-48">
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg"
          >
            <option value="ALL">全部簽核狀態</option>
            <option value="簽核中">簽核中 (審理中)</option>
            <option value="已核准">已核准 (結案)</option>
            <option value="已退回">已退回</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 報告清單 */}
        <div className="lg:col-span-5 space-y-3">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <h2 className="text-sm font-bold text-slate-700 border-b pb-2">心得報告列表 (共 {filtered.length} 篇)</h2>
            <div className="space-y-2.5 max-h-[550px] overflow-y-auto pr-1">
              {filtered.map(r => (
                <div
                  key={r.id}
                  onClick={() => setSelectedReport(r)}
                  className={`p-3.5 rounded-lg border cursor-pointer transition-all ${
                    selectedReport?.id === r.id
                      ? 'bg-blue-50/90 border-[#0056b3] shadow-sm'
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-sm text-slate-900">{r.authorName} ({r.authorEmpNo})</span>
                    <span className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                      r.approvalStatus === '已核准' ? 'bg-emerald-100 text-emerald-800' :
                      r.approvalStatus === '簽核中' ? 'bg-amber-100 text-amber-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {r.approvalStatus}
                    </span>
                  </div>
                  <p className="text-xs text-[#0056b3] font-semibold mt-1 truncate">{r.courseName}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                    <span>{r.authorDept}</span>
                    <span>{r.writeDate}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: 詳細心得內容與四級簽核軌跡 */}
        <div className="lg:col-span-7">
          {selectedReport ? (
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
              <div className="flex items-start justify-between border-b pb-4">
                <div>
                  <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-mono font-bold">
                    {selectedReport.id}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{selectedReport.courseName}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    撰寫人：{selectedReport.authorName} ({selectedReport.authorEmpNo}) · {selectedReport.authorDept} · 日期：{selectedReport.writeDate}
                  </p>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                  selectedReport.approvalStatus === '已核准' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {selectedReport.approvalStatus}
                </span>
              </div>

              {/* 報告內文 */}
              <div className="space-y-3 text-sm">
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">◆ 核心收穫與重點摘要</h4>
                  <div className="mt-1 p-3 bg-slate-50 rounded-lg text-slate-800 leading-relaxed border border-slate-100">
                    {selectedReport.keyTakeaways}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">◆ 工作應用與導入計畫</h4>
                  <div className="mt-1 p-3 bg-slate-50 rounded-lg text-slate-800 leading-relaxed border border-slate-100 whitespace-pre-line">
                    {selectedReport.workApplicationPlan}
                  </div>
                </div>

                {selectedReport.improvementSuggestions && (
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">◆ 改善建議</h4>
                    <div className="mt-1 p-3 bg-slate-50 rounded-lg text-slate-700 leading-relaxed border border-slate-100">
                      {selectedReport.improvementSuggestions}
                    </div>
                  </div>
                )}
              </div>

              {/* 四級簽核履歷進度 */}
              <div className="pt-4 border-t border-slate-200 space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600" />
                  <span>主管四級簽核軌跡 (單位主管課級 → 部門主管理級 → 人資欣雯 → 總經理)</span>
                </h4>

                <div className="space-y-2">
                  {selectedReport.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-lg border text-xs flex items-center justify-between ${
                        step.status === '已核准'
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-900'
                          : step.status === '待簽核'
                          ? 'bg-amber-50/70 border-amber-200 text-amber-900 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold">{step.level}</span>
                          <span>({step.approverName} {step.approverTitle})</span>
                        </div>
                        {step.comment && (
                          <p className="mt-1 text-[11px] text-slate-600 italic">「{step.comment}」</p>
                        )}
                      </div>

                      <div className="text-right shrink-0">
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          step.status === '已核准' ? 'bg-emerald-200 text-emerald-900' :
                          step.status === '待簽核' ? 'bg-amber-200 text-amber-900' :
                          'bg-slate-200 text-slate-600'
                        }`}>
                          {step.status}
                        </span>
                        {step.approvedAt && (
                          <div className="text-[10px] text-slate-500 font-mono mt-0.5">{step.approvedAt}</div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-400 bg-white rounded-xl border border-slate-200">
              請從左側選取心得報告檢視詳細內容
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
