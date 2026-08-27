import React, { useState } from 'react';
import { ReflectionReport, Employee } from '../../types';
import { CheckSquare, CheckCircle, XCircle, ArrowRight, Shield, UserCheck, Stamp, Code, AlertCircle } from 'lucide-react';

interface ApprovalWorkflowPageProps {
  reflections: ReflectionReport[];
  currentUser: Employee;
  onUpdateReflection: (updated: ReflectionReport) => void;
  onOpenSource: (fileKey: string) => void;
}

export const ApprovalWorkflowPage: React.FC<ApprovalWorkflowPageProps> = ({
  reflections,
  currentUser,
  onUpdateReflection,
  onOpenSource
}) => {
  const [selectedReportId, setSelectedReportId] = useState(reflections[0]?.id || '');
  const [approvalComment, setApprovalComment] = useState('核准。內容撰寫詳實，具體切合公司業務改善目標，准予結案備查。');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const currentReport = reflections.find(r => r.id === selectedReportId) || reflections[0];

  const handleApprove = () => {
    if (!currentReport) return;
    const nextIdx = currentReport.currentStepIndex + 1;
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const updatedSteps = currentReport.steps.map((step, idx) => {
      if (idx === currentReport.currentStepIndex) {
        return {
          ...step,
          status: '已核准' as const,
          comment: approvalComment,
          approvedAt: nowStr,
          stampCode: `${currentUser.name} (${step.level}核准)`
        };
      } else if (idx === nextIdx) {
        return {
          ...step,
          status: '待簽核' as const
        };
      }
      return step;
    });

    const isFinished = nextIdx >= 4;
    const updatedReport: ReflectionReport = {
      ...currentReport,
      currentStepIndex: nextIdx,
      approvalStatus: isFinished ? '已核准' : '簽核中',
      steps: updatedSteps
    };

    onUpdateReflection(updatedReport);
    setActionNotice(
      isFinished
        ? `🎉 簽核流程全部完成！總經理已決行結案，系統已產出正式結案報告。`
        : `✅ 本關卡已核准！案件已自動送達下一關：${updatedSteps[nextIdx]?.level} (${updatedSteps[nextIdx]?.approverName})。`
    );
    setTimeout(() => setActionNotice(null), 5000);
  };

  const handleReject = () => {
    if (!currentReport) return;
    const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const updatedSteps = currentReport.steps.map((step, idx) => {
      if (idx === currentReport.currentStepIndex) {
        return {
          ...step,
          status: '已駁回' as const,
          comment: approvalComment || '退回同仁補正內容。',
          approvedAt: nowStr
        };
      }
      return step;
    });

    const updatedReport: ReflectionReport = {
      ...currentReport,
      approvalStatus: '已退回',
      steps: updatedSteps
    };

    onUpdateReflection(updatedReport);
    setActionNotice(`⚠️ 案件已退回給原撰寫人 (${currentReport.authorName}) 補正。`);
    setTimeout(() => setActionNotice(null), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">5-1. 簽核管理 - 簽核作業</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">ApprovalWorkflow.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            心得報告撰寫完後需經各級主管簽核，其簽核流程如下：單位主管（課級） → 部門主管（理級） → 人資（欣雯） → 總經理
          </p>
        </div>
        <button
          onClick={() => onOpenSource('ApprovalWorkflow.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 ApprovalWorkflow.aspx / .vb</span>
        </button>
      </div>

      {actionNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">{actionNotice}</span>
        </div>
      )}

      {/* 四級簽核流程圖 (4-Step Stepper) */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#0056b3]" />
            <span>標準四級簽核流程鏈 (Approval Workflow Chain)</span>
          </h2>
          <span className="text-xs text-slate-500">
            當前案件：<strong className="text-slate-800">{currentReport?.authorName}</strong> ({currentReport?.courseName})
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 relative">
          {currentReport?.steps.map((step, idx) => {
            const isPassed = step.status === '已核准';
            const isCurrent = currentReport.currentStepIndex === idx && currentReport.approvalStatus === '簽核中';
            const isRejected = step.status === '已駁回';

            return (
              <div
                key={idx}
                className={`p-4 rounded-xl border transition-all relative ${
                  isPassed
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900 shadow-sm'
                    : isCurrent
                    ? 'bg-amber-50/90 border-amber-400 ring-2 ring-amber-300 text-amber-950 shadow-md animate-pulse-slow'
                    : isRejected
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-1">
                  <span>第 {idx + 1} 關</span>
                  <span className={`px-2 py-0.5 rounded text-[11px] ${
                    isPassed ? 'bg-emerald-200 text-emerald-900 font-extrabold' :
                    isCurrent ? 'bg-amber-400 text-slate-950 font-black' :
                    'bg-slate-200 text-slate-600'
                  }`}>
                    {isCurrent ? '⌛ 待審中' : step.status}
                  </span>
                </div>

                <div className="font-extrabold text-sm text-slate-900 mt-1">
                  {step.level}
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  {step.approverName} ({step.approverTitle})
                </div>

                {step.comment && (
                  <p className="mt-2 text-[11px] text-slate-700 bg-white/70 p-1.5 rounded border border-slate-200/60 line-clamp-2">
                    「{step.comment}」
                  </p>
                )}

                {step.approvedAt && (
                  <div className="mt-2 text-[10px] text-slate-500 font-mono">
                    核准時間：{step.approvedAt}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 待簽核心得報告詳情 */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="text-base font-bold text-slate-800">待簽核心得報告內文審查</h2>
              <select
                value={selectedReportId}
                onChange={e => setSelectedReportId(e.target.value)}
                className="px-3 py-1 text-xs bg-slate-50 border border-slate-300 rounded font-medium"
              >
                {reflections.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.authorName} ({r.courseName.slice(0, 16)}...) - {r.approvalStatus}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-slate-50 p-3 rounded-lg border border-slate-100">
              <div>
                <span className="text-slate-400 block">撰寫學員</span>
                <strong className="text-slate-800 font-bold">{currentReport.authorName} ({currentReport.authorEmpNo})</strong>
              </div>
              <div>
                <span className="text-slate-400 block">所屬部門</span>
                <strong className="text-slate-800">{currentReport.authorDept}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">撰寫日期</span>
                <strong className="text-slate-800">{currentReport.writeDate}</strong>
              </div>
            </div>

            <div className="space-y-3 text-sm">
              <div>
                <span className="text-xs font-bold text-slate-600">◆ 課程名稱</span>
                <p className="font-semibold text-slate-900 mt-0.5">{currentReport.courseName}</p>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-600">◆ 1. 核心收穫與重點摘要</span>
                <div className="mt-1 p-3 bg-slate-50 rounded-lg text-slate-800 leading-relaxed border border-slate-200">
                  {currentReport.keyTakeaways}
                </div>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-600">◆ 2. 工作具體應用與導入計畫</span>
                <div className="mt-1 p-3 bg-slate-50 rounded-lg text-slate-800 leading-relaxed border border-slate-200 whitespace-pre-line">
                  {currentReport.workApplicationPlan}
                </div>
              </div>

              {currentReport.improvementSuggestions && (
                <div>
                  <span className="text-xs font-bold text-slate-600">◆ 3. 改善建議</span>
                  <div className="mt-1 p-3 bg-slate-50 rounded-lg text-slate-700 border border-slate-200">
                    {currentReport.improvementSuggestions}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: 主管簽核決行操作區 */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-800 border-b pb-3 flex items-center gap-2">
              <Stamp className="w-5 h-5 text-[#0056b3]" />
              <span>主管線上簽核作業區 (Sign-off Action)</span>
            </h2>

            {currentReport.currentStepIndex < 4 && currentReport.approvalStatus === '簽核中' ? (
              <div className="space-y-4">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-slate-500">當前簽核關卡：</span>
                    <strong className="text-[#0056b3] font-bold">
                      {currentReport.steps[currentReport.currentStepIndex]?.level}
                    </strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">預定簽核主管：</span>
                    <strong className="text-slate-800">
                      {currentReport.steps[currentReport.currentStepIndex]?.approverName} ({currentReport.steps[currentReport.currentStepIndex]?.approverTitle})
                    </strong>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    主管簽核審批意見 (批註) <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={approvalComment}
                    onChange={e => setApprovalComment(e.target.value)}
                    placeholder="請輸入主管核准或退回改善意見..."
                    className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 leading-relaxed"
                  />
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleApprove}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>✓ 核准並呈送下一關</span>
                  </button>

                  <button
                    onClick={handleReject}
                    className="px-4 py-3 bg-slate-100 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 border border-slate-300 text-slate-700 font-bold text-sm rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>退回補正</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 text-center space-y-2 bg-emerald-50 rounded-lg border border-emerald-200">
                <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                <h3 className="text-base font-bold text-emerald-900">本案件簽核流程已全數結案</h3>
                <p className="text-xs text-emerald-700">
                  四級主管（單位主管課級 → 部門主管理級 → 人資欣雯 → 總經理）已全數核決完畢。
                </p>
                <div className="pt-2">
                  <span className="text-xs bg-emerald-200 text-emerald-900 px-3 py-1 rounded-full font-bold">
                    可前往「7-2 PDF文件產出」匯出完整結案公文
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
