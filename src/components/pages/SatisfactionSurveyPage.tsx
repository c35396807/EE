import React, { useState } from 'react';
import { Course, Employee, SatisfactionSurveyResponse } from '../../types';
import { Smile, Star, Send, CheckCircle2, Code } from 'lucide-react';

interface SatisfactionSurveyPageProps {
  courses: Course[];
  currentUser: Employee;
  surveys: SatisfactionSurveyResponse[];
  onAddSurvey: (survey: SatisfactionSurveyResponse) => void;
  onOpenSource: (fileKey: string) => void;
}

export const SatisfactionSurveyPage: React.FC<SatisfactionSurveyPageProps> = ({
  courses,
  currentUser,
  surveys,
  onAddSurvey,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');
  const [q1, setQ1] = useState(5);
  const [q2, setQ2] = useState(5);
  const [q3, setQ3] = useState(5);
  const [q4, setQ4] = useState(4);
  const [q5, setQ5] = useState(5);
  const [q6, setQ6] = useState(5);
  const [comments, setComments] = useState('講師解說非常深入淺出，範例切合開發實務，希望未來能多開此類進階資安課程！');
  const [successNotice, setSuccessNotice] = useState(false);

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];

  const surveyItems = [
    { key: 'q1', title: '1. 課程內容符合需求程度', value: q1, setter: setQ1 },
    { key: 'q2', title: '2. 講師授課方式及表達能力', value: q2, setter: setQ2 },
    { key: 'q3', title: '3. 教材內容與實用性', value: q3, setter: setQ3 },
    { key: 'q4', title: '4. 課程時間安排適當性', value: q4, setter: setQ4 },
    { key: 'q5', title: '5. 課程對工作上的幫助程度', value: q5, setter: setQ5 },
    { key: 'q6', title: '6. 整體滿意度 (Overall)', value: q6, setter: setQ6, isOverall: true },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newResponse: SatisfactionSurveyResponse = {
      id: `SURV${Date.now().toString().slice(-6)}`,
      courseId: selectedCourseId,
      employeeId: currentUser.id,
      empNo: currentUser.empNo,
      empName: currentUser.name,
      submittedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      q1_needMatch: q1,
      q2_instructorSkill: q2,
      q3_materialUtility: q3,
      q4_timeArrangement: q4,
      q5_workHelp: q5,
      q6_overallRating: q6,
      comments
    };

    onAddSurvey(newResponse);
    setSuccessNotice(true);
    setTimeout(() => setSuccessNotice(false), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">6-1. 滿意度調查 - 滿意度調查</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">SatisfactionSurvey.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            人員參加完課程後需填寫滿意度調查，針對 6 大評估項目進行 1～5 分評分方式評估。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('SatisfactionSurvey.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 SatisfactionSurvey.aspx / .vb</span>
        </button>
      </div>

      {successNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">
            ✅ 滿意度調查問卷已成功提交！感謝您的寶貴回饋，統計結果已即時匯入「7-1 課程滿意度報表」。
          </span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-b pb-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">調查課程名稱</label>
            <select
              value={selectedCourseId}
              onChange={e => setSelectedCourseId(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-medium"
            >
              {courses.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.date})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">填寫學員資訊</label>
            <input
              type="text"
              readOnly
              value={`${currentUser.name} (${currentUser.empNo}) · ${currentUser.department}`}
              className="w-full px-3 py-2 text-sm bg-slate-100 border border-slate-300 rounded-lg text-slate-700 font-bold"
            />
          </div>
        </div>

        {/* 6 大項評分表格 (1~5分) */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span>課程各項評估指標 (評分方式：1分 非常不滿意 ～ 5分 非常滿意)</span>
            </h2>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 text-xs font-bold text-center border-b border-slate-200">
                  <th className="p-3 text-left w-2/5">評估項目 (Evaluation Criteria)</th>
                  <th className="p-3 w-1/8 text-slate-500">1分<br/><span className="text-[10px] font-normal">非常不滿意</span></th>
                  <th className="p-3 w-1/8 text-slate-500">2分<br/><span className="text-[10px] font-normal">不滿意</span></th>
                  <th className="p-3 w-1/8 text-slate-500">3分<br/><span className="text-[10px] font-normal">普通</span></th>
                  <th className="p-3 w-1/8 text-slate-500">4分<br/><span className="text-[10px] font-normal">滿意</span></th>
                  <th className="p-3 w-1/8 text-blue-700">5分<br/><span className="text-[10px] font-normal">非常滿意</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {surveyItems.map((item) => (
                  <tr key={item.key} className={`hover:bg-blue-50/30 transition-colors ${item.isOverall ? 'bg-amber-50/40 font-bold' : ''}`}>
                    <td className={`p-3.5 ${item.isOverall ? 'text-blue-900 font-bold' : 'text-slate-800'}`}>
                      {item.title}
                    </td>
                    {[1, 2, 3, 4, 5].map((val) => (
                      <td key={val} className="p-3.5 text-center">
                        <label className="inline-flex items-center justify-center cursor-pointer p-1">
                          <input
                            type="radio"
                            name={item.key}
                            value={val}
                            checked={item.value === val}
                            onChange={() => item.setter(val)}
                            className="w-4 h-4 text-blue-600 focus:ring-blue-500 cursor-pointer"
                          />
                        </label>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-1.5">
            其他寶貴意見或建議 (Comments & Suggestions)
          </label>
          <textarea
            rows={3}
            value={comments}
            onChange={e => setComments(e.target.value)}
            placeholder="請留下您對本次課程的具體收穫與改進建議..."
            className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="pt-3 border-t border-slate-200 flex items-center justify-end">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-[#0056b3] hover:bg-[#004494] text-white text-sm font-bold rounded-lg shadow transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>提交滿意度調查問卷 (Submit Survey)</span>
          </button>
        </div>
      </form>
    </div>
  );
};

interface SatisfactionReportPageProps {
  courses: Course[];
  surveys: SatisfactionSurveyResponse[];
  onOpenSource: (fileKey: string) => void;
}

export const SatisfactionReportPage: React.FC<SatisfactionReportPageProps> = ({
  courses,
  surveys,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');

  const courseSurveys = surveys.filter(s => s.courseId === selectedCourseId);
  const count = courseSurveys.length || 1;

  // 計算 6 大項目平均得分
  const avgQ1 = (courseSurveys.reduce((sum, s) => sum + s.q1_needMatch, 0) / count).toFixed(2);
  const avgQ2 = (courseSurveys.reduce((sum, s) => sum + s.q2_instructorSkill, 0) / count).toFixed(2);
  const avgQ3 = (courseSurveys.reduce((sum, s) => sum + s.q3_materialUtility, 0) / count).toFixed(2);
  const avgQ4 = (courseSurveys.reduce((sum, s) => sum + s.q4_timeArrangement, 0) / count).toFixed(2);
  const avgQ5 = (courseSurveys.reduce((sum, s) => sum + s.q5_workHelp, 0) / count).toFixed(2);
  const avgQ6 = (courseSurveys.reduce((sum, s) => sum + s.q6_overallRating, 0) / count).toFixed(2);

  const overallAvg = (
    (Number(avgQ1) + Number(avgQ2) + Number(avgQ3) + Number(avgQ4) + Number(avgQ5) + Number(avgQ6)) / 6
  ).toFixed(2);

  const metrics = [
    { name: '1. 課程內容符合需求程度', avg: avgQ1, target: 5 },
    { name: '2. 講師授課方式及表達能力', avg: avgQ2, target: 5 },
    { name: '3. 教材內容與實用性', avg: avgQ3, target: 5 },
    { name: '4. 課程時間安排適當性', avg: avgQ4, target: 5 },
    { name: '5. 課程對工作上的幫助程度', avg: avgQ5, target: 5 },
    { name: '6. 整體滿意度 (Overall)', avg: avgQ6, target: 5 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">7-1. 報表管理 - 課程滿意度</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">SatisfactionReport.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            顯示出課程滿意度調查後整體統計結果，呈現各維度平均分數與指標。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('SatisfactionReport.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 SatisfactionReport.aspx / .vb</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label className="text-sm font-bold text-slate-700">選擇統計課程：</label>
          <select
            value={selectedCourseId}
            onChange={e => setSelectedCourseId(e.target.value)}
            className="w-full sm:w-96 px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-medium"
          >
            {courses.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.date})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 bg-blue-50 text-blue-800 rounded-lg text-xs font-bold border border-blue-200">
            問卷回收：{courseSurveys.length} 份
          </div>
          <div className="px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-bold border border-emerald-200">
            綜合總分：{overallAvg} / 5.0 分
          </div>
        </div>
      </div>

      {/* 6 大指標長條統計圖與分析 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-800 border-b pb-3">6 大維度平均滿意度得分分析</h2>
            <div className="space-y-4">
              {metrics.map((m, idx) => {
                const pct = (Number(m.avg) / 5) * 100;
                return (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{m.name}</span>
                      <span className="text-[#0056b3] font-mono font-bold text-sm">
                        {m.avg} <span className="text-xs text-slate-400 font-normal">/ 5.0 ({pct.toFixed(0)}%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* 右側：學員意見回饋 */}
        <div className="lg:col-span-5">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-800 border-b pb-3">參訓學員意見回饋清單 (Comments)</h2>
            <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
              {courseSurveys.map((s, idx) => (
                <div key={s.id || idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{s.empName} ({s.empNo})</span>
                    <span className="text-amber-500 font-bold">★ {s.q6_overallRating}.0</span>
                  </div>
                  <p className="text-slate-600 italic">「{s.comments}」</p>
                  <span className="text-[10px] text-slate-400 font-mono block text-right">{s.submittedAt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
