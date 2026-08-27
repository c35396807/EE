import React, { useState } from 'react';
import { Course, ExamQuestion, QuestionType } from '../../types';
import { PlusCircle, Trash2, HelpCircle, CheckCircle2, Code, FileQuestion } from 'lucide-react';

interface ExamQuestionsPageProps {
  courses: Course[];
  questions: ExamQuestion[];
  onAddQuestion: (q: ExamQuestion) => void;
  onDeleteQuestion: (id: string) => void;
  onOpenSource: (fileKey: string) => void;
}

export const ExamQuestionsPage: React.FC<ExamQuestionsPageProps> = ({
  courses,
  questions,
  onAddQuestion,
  onDeleteQuestion,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');
  const [questionType, setQuestionType] = useState<QuestionType>('是非');
  const [questionText, setQuestionText] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctAnswer, setCorrectAnswer] = useState('O');
  const [score, setScore] = useState(25);
  const [explanation, setExplanation] = useState('');
  const [msg, setMsg] = useState<string | null>(null);

  const courseQuestions = questions.filter(q => q.courseId === selectedCourseId);
  const totalScore = courseQuestions.reduce((acc, q) => acc + q.score, 0);

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) {
      alert('請輸入考題題目敘述！');
      return;
    }

    let options: string[] = [];
    if (questionType === '選擇') {
      if (!optionA || !optionB) {
        alert('選擇題至少需填寫選項 A 與選項 B！');
        return;
      }
      options = [
        `A. ${optionA}`,
        `B. ${optionB}`,
        optionC ? `C. ${optionC}` : '',
        optionD ? `D. ${optionD}` : ''
      ].filter(Boolean);
    } else {
      options = ['O (正確)', 'X (錯誤)'];
    }

    const newQ: ExamQuestion = {
      id: `Q${Date.now().toString().slice(-5)}`,
      courseId: selectedCourseId,
      type: questionType,
      questionText,
      options,
      correctAnswer,
      score: Number(score) || 20,
      explanation
    };

    onAddQuestion(newQ);
    setMsg('✅ 測驗考題已成功儲存至題庫！');
    setQuestionText('');
    setOptionA('');
    setOptionB('');
    setOptionC('');
    setOptionD('');
    setExplanation('');
    setTimeout(() => setMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">3-1. 測驗管理 - 測驗考題建立</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">ExamQuestions.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            針對課程建立測驗題目，考題資料欄位包含：課程名稱、考題類型（是非、選擇）、考題題目與考題解答及配分。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('ExamQuestions.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 ExamQuestions.aspx / .vb</span>
        </button>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">{msg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: 建立考題表單 */}
        <div className="lg:col-span-5">
          <form onSubmit={handleAddQuestion} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-800 border-b pb-2 flex items-center gap-2">
              <FileQuestion className="w-5 h-5 text-[#0056b3]" />
              <span>新增測驗題目 (考題欄位設定)</span>
            </h2>

            {/* 課程名稱 */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                課程名稱 <span className="text-rose-500">*</span>
              </label>
              <select
                value={selectedCourseId}
                onChange={e => setSelectedCourseId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* 考題類型 (是非、選擇) */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                考題類型 <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center gap-6 pt-1">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-700">
                  <input
                    type="radio"
                    name="qType"
                    value="是非"
                    checked={questionType === '是非'}
                    onChange={() => {
                      setQuestionType('是非');
                      setCorrectAnswer('O');
                    }}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span>是非題 (True / False)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-700">
                  <input
                    type="radio"
                    name="qType"
                    value="選擇"
                    checked={questionType === '選擇'}
                    onChange={() => {
                      setQuestionType('選擇');
                      setCorrectAnswer('A');
                    }}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span>選擇題 (Multiple Choice)</span>
                </label>
              </div>
            </div>

            {/* 題目敘述 */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                題目內容敘述 <span className="text-rose-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={questionText}
                onChange={e => setQuestionText(e.target.value)}
                placeholder="請輸入考題題目內容..."
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* 若為選擇題，顯示選項輸入 */}
            {questionType === '選擇' && (
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg space-y-2">
                <span className="block text-xs font-bold text-slate-700">選擇題選項內容</span>
                <input
                  type="text"
                  placeholder="選項 A (必填)"
                  value={optionA}
                  onChange={e => setOptionA(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
                <input
                  type="text"
                  placeholder="選項 B (必填)"
                  value={optionB}
                  onChange={e => setOptionB(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
                <input
                  type="text"
                  placeholder="選項 C (選填)"
                  value={optionC}
                  onChange={e => setOptionC(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
                <input
                  type="text"
                  placeholder="選項 D (選填)"
                  value={optionD}
                  onChange={e => setOptionD(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white border border-slate-300 rounded"
                />
              </div>
            )}

            {/* 考題解答與配分 */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  考題解答 (標準答案) <span className="text-rose-500">*</span>
                </label>
                {questionType === '是非' ? (
                  <select
                    value={correctAnswer}
                    onChange={e => setCorrectAnswer(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-bold text-emerald-700"
                  >
                    <option value="O">O (正確 / True)</option>
                    <option value="X">X (錯誤 / False)</option>
                  </select>
                ) : (
                  <select
                    value={correctAnswer}
                    onChange={e => setCorrectAnswer(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-bold text-emerald-700"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  配分 (分) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={score}
                  onChange={e => setScore(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-bold text-blue-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">解答詳解與考點說明</label>
              <input
                type="text"
                value={explanation}
                onChange={e => setExplanation(e.target.value)}
                placeholder="例如：需使用參數化查詢避免 SQL Injection"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#0056b3] hover:bg-[#004494] text-white text-sm font-bold rounded-lg shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>新增考題至題庫 (Add Question)</span>
            </button>
          </form>
        </div>

        {/* Right Side: 已建立題庫列表 */}
        <div className="lg:col-span-7">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-800">已建立測驗考題題庫 (GridView)</h2>
                <p className="text-xs text-slate-500">當前題數：{courseQuestions.length} 題</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${totalScore === 100 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                  總分：{totalScore} 分 {totalScore === 100 ? '(標準滿分)' : ''}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {courseQuestions.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-sm border-2 border-dashed border-slate-200 rounded-lg">
                  目前尚未建立測驗題目，請於左側建立考題。
                </div>
              ) : (
                courseQuestions.map((q, idx) => (
                  <div key={q.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-all space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded">
                          第 {idx + 1} 題 · {q.type}題
                        </span>
                        <span className="text-xs bg-amber-100 text-amber-900 font-bold px-2 py-0.5 rounded font-mono">
                          {q.score} 分
                        </span>
                      </div>
                      <button
                        onClick={() => onDeleteQuestion(q.id)}
                        className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                        title="刪除題目"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                      {q.questionText}
                    </p>

                    {q.options && q.options.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs text-slate-600">
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx} className="bg-white p-1.5 rounded border border-slate-100">
                            {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/80 text-xs">
                      <div className="flex items-center gap-1 text-emerald-700 font-bold">
                        <span>標準解答：</span>
                        <span className="bg-emerald-100 px-2 py-0.5 rounded font-mono text-emerald-800">{q.correctAnswer}</span>
                      </div>
                      {q.explanation && (
                        <span className="text-slate-500 italic text-[11px]">解析：{q.explanation}</span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ExamRosterPageProps {
  courses: Course[];
  attendees: any[];
  onOpenSource: (fileKey: string) => void;
}

export const ExamRosterPage: React.FC<ExamRosterPageProps> = ({
  courses,
  attendees,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');

  const courseAttendees = attendees.filter(a => a.courseId === selectedCourseId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">3-2. 測驗管理 - 測驗名單建立</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">ExamRoster.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            針對課程測驗建立對應的測驗人員名單、成績登記與測驗狀態維護。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('ExamRoster.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 ExamRoster.aspx / .vb</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <label className="text-sm font-bold text-slate-700">指定測驗課程：</label>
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

      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <h2 className="text-base font-bold text-slate-800">受測人員名單與測驗成績清單 (Exam Roster GridView)</h2>
          <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded font-bold">
            總受測人數：{courseAttendees.length} 人
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-xs font-bold border-b border-slate-200">
                <th className="p-3">工號</th>
                <th className="p-3">學員姓名</th>
                <th className="p-3">所屬部門</th>
                <th className="p-3">測驗狀態</th>
                <th className="p-3">測驗得分</th>
                <th className="p-3">交卷完成時間</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courseAttendees.map(att => (
                <tr key={att.id} className="hover:bg-slate-50">
                  <td className="p-3 font-mono font-bold text-blue-700">{att.empNo}</td>
                  <td className="p-3 font-bold text-slate-800">{att.name}</td>
                  <td className="p-3 text-slate-600 text-xs">{att.department}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 text-xs rounded-full font-bold ${
                      att.status === '及格' ? 'bg-emerald-100 text-emerald-800' :
                      att.status === '已完成' ? 'bg-blue-100 text-blue-800' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {att.status}
                    </span>
                  </td>
                  <td className="p-3 font-mono font-bold text-base text-slate-800">
                    {att.score !== undefined ? `${att.score} 分` : '-'}
                  </td>
                  <td className="p-3 text-xs text-slate-500 font-mono">
                    {att.completedAt || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
