import React, { useState } from 'react';
import { Course, Employee, CourseCategory, TeachingMode } from '../../types';
import { PlusCircle, Upload, CheckCircle2, FileText, Calendar, Clock, MapPin, Users, HelpCircle, Code } from 'lucide-react';

interface CourseCreatePageProps {
  courses: Course[];
  employees: Employee[];
  onAddCourse: (course: Course) => void;
  onOpenSource: (fileKey: string) => void;
}

export const CourseCreatePage: React.FC<CourseCreatePageProps> = ({
  courses,
  employees,
  onAddCourse,
  onOpenSource
}) => {
  const [courseName, setCourseName] = useState('');
  const [courseDate, setCourseDate] = useState('2026-09-15');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('16:00');
  const [location, setLocation] = useState('企業總部 7F 第一多功能階梯教室');
  const [mode, setMode] = useState<TeachingMode>('內訓');
  const [category, setCategory] = useState<CourseCategory>('資訊安全');
  const [instructor, setInstructor] = useState('張志遠 資深資安顧問');
  const [requireExam, setRequireExam] = useState(true);
  const [requireReport, setRequireReport] = useState(true);
  const [notes, setNotes] = useState('請參訓同仁自備筆記型電腦並安裝 Visual Studio 開發環境。');
  const [selectedEmpIds, setSelectedEmpIds] = useState<string[]>(['EMP001', 'EMP002', 'EMP003', 'EMP004']);
  const [attachments, setAttachments] = useState<{ name: string; size: string; type: string; uploadTime: string }[]>([
    { name: 'ASP.NET_資安課程簽呈核准本.pdf', size: '1.4 MB', type: 'application/pdf', uploadTime: '2026-08-20 14:30' }
  ]);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleToggleEmp = (id: string) => {
    setSelectedEmpIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleSelectAllEmp = () => {
    if (selectedEmpIds.length === employees.length) {
      setSelectedEmpIds([]);
    } else {
      setSelectedEmpIds(employees.map(e => e.id));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((f: File) => ({
        name: f.name,
        size: `${(f.size / 1024).toFixed(1)} KB`,
        type: f.type || 'document',
        uploadTime: new Date().toISOString().slice(0, 16).replace('T', ' ')
      }));
      setAttachments(prev => [...prev, ...newFiles]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseName.trim()) {
      alert('請填寫課程名稱！');
      return;
    }

    const newCourse: Course = {
      id: `CRS2026-${String(courses.length + 1).padStart(3, '0')}`,
      code: `EDU-2026-${String(courses.length + 1).padStart(3, '0')}`,
      name: courseName,
      date: courseDate,
      startTime,
      endTime,
      location,
      mode,
      category,
      instructor,
      requireExam,
      requireReport,
      notes,
      attachments,
      targetEmployeeIds: selectedEmpIds,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' ')
    };

    onAddCourse(newCourse);
    setSuccessMessage(`✅ 課程「${courseName}」已成功建立並儲存至資料庫！已指派 ${selectedEmpIds.length} 名同仁參訓。`);
    setCourseName('');
    setTimeout(() => setSuccessMessage(null), 6000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">1-1. 課程管理 - 課程建立</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">CourseCreate.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            填寫開課資料、指定參訓員工名單、設定課後測驗與心得報告繳交要求，並上傳開課資訊簽呈附件。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('CourseCreate.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 CourseCreate.aspx / .vb</span>
        </button>
      </div>

      {successMessage && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">{successMessage}</span>
        </div>
      )}

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Section 1: 基本開課資料 */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-5 h-5 text-[#0056b3]" />
            <h2 className="text-lg font-bold text-slate-800">基本開課欄位設定</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* 課程名稱 */}
            <div className="md:col-span-8">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                課程名稱 <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={courseName}
                onChange={e => setCourseName(e.target.value)}
                placeholder="例：ASP.NET Core 微服務架構與實務開發"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              />
            </div>

            {/* 課程類別 */}
            <div className="md:col-span-4">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                課程類別 <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as CourseCategory)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="專業技術">專業技術</option>
                <option value="通識管理">通識管理</option>
                <option value="品質安全">品質安全</option>
                <option value="資訊安全">資訊安全</option>
                <option value="法規遵循">法規遵循</option>
                <option value="新人培訓">新人培訓</option>
              </select>
            </div>

            {/* 課程日期 */}
            <div className="md:col-span-4">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                課程日期 <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={courseDate}
                onChange={e => setCourseDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* 上課時間 (開始~結束) */}
            <div className="md:col-span-4">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                開始時間 <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="time"
                  required
                  value={startTime}
                  onChange={e => setStartTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="md:col-span-4">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                結束時間 <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="time"
                  required
                  value={endTime}
                  onChange={e => setEndTime(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* 上課地點 */}
            <div className="md:col-span-6">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                上課地點 <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  value={location}
                  onChange={e => setLocation(e.target.value)}
                  placeholder="例：總部大樓 7F 第一多功能演講廳"
                  className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* 授課方式 (內訓 / 外訓 點選) */}
            <div className="md:col-span-3">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                授課方式 <span className="text-rose-500">*</span>
              </label>
              <div className="flex items-center gap-4 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                  <input
                    type="radio"
                    name="teachingMode"
                    value="內訓"
                    checked={mode === '內訓'}
                    onChange={() => setMode('內訓')}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span>內訓</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-slate-700">
                  <input
                    type="radio"
                    name="teachingMode"
                    value="外訓"
                    checked={mode === '外訓'}
                    onChange={() => setMode('外訓')}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                  />
                  <span>外訓</span>
                </label>
              </div>
            </div>

            {/* 講師姓名 */}
            <div className="md:col-span-3">
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                講師姓名 / 機構
              </label>
              <input
                type="text"
                value={instructor}
                onChange={e => setInstructor(e.target.value)}
                placeholder="例：張志遠 顧問"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: 考核與心得設定 */}
        <div className="p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-[#0056b3]" />
            <h2 className="text-lg font-bold text-slate-800">課後測驗與心得報告設定</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 課後測驗 (設定課後是否需測驗 點選) */}
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <span className="block text-sm font-bold text-slate-800 mb-2">課後測驗設定</span>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="requireExam"
                    checked={requireExam === true}
                    onChange={() => setRequireExam(true)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="font-semibold text-blue-700">需進行課後測驗</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="requireExam"
                    checked={requireExam === false}
                    onChange={() => setRequireExam(false)}
                    className="w-4 h-4 text-slate-500"
                  />
                  <span className="text-slate-600">無需測驗</span>
                </label>
              </div>
              <p className="text-xs text-slate-400 mt-2">勾選後可在「3-1 測驗考題建立」與「3-2 測驗名單建立」中維護題庫與登記成績。</p>
            </div>

            {/* 心得報告 (設定課後是否需撰寫心得報告 點選) */}
            <div className="p-4 bg-white rounded-lg border border-slate-200 shadow-sm">
              <span className="block text-sm font-bold text-slate-800 mb-2">心得報告設定</span>
              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="requireReport"
                    checked={requireReport === true}
                    onChange={() => setRequireReport(true)}
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="font-semibold text-blue-700">需撰寫心得報告</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input
                    type="radio"
                    name="requireReport"
                    checked={requireReport === false}
                    onChange={() => setRequireReport(false)}
                    className="w-4 h-4 text-slate-500"
                  />
                  <span className="text-slate-600">無需撰寫</span>
                </label>
              </div>
              <p className="text-xs text-slate-400 mt-2">勾選後完訓學員須於「4-1 心得撰寫」填寫並進入四級主管簽核流程。</p>
            </div>
          </div>
        </div>

        {/* Section 3: 參訓人員 (可選擇員工名單 名單勾選) */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#0056b3]" />
              <h2 className="text-lg font-bold text-slate-800">參訓人員名單勾選 (員工名冊)</h2>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">
                已選取 {selectedEmpIds.length} / {employees.length} 人
              </span>
            </div>
            <button
              type="button"
              onClick={handleSelectAllEmp}
              className="text-xs text-blue-600 hover:text-blue-800 font-bold underline"
            >
              {selectedEmpIds.length === employees.length ? '取消全選' : '全部選取'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-56 overflow-y-auto p-3 bg-slate-50 rounded-lg border border-slate-200">
            {employees.map(emp => {
              const isChecked = selectedEmpIds.includes(emp.id);
              return (
                <label
                  key={emp.id}
                  className={`flex items-center gap-2.5 p-2.5 rounded-md border cursor-pointer transition-all ${
                    isChecked
                      ? 'bg-blue-50/80 border-blue-300 text-blue-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleEmp(emp.id)}
                    className="w-4 h-4 text-blue-600 rounded"
                  />
                  <div className="text-xs flex flex-col">
                    <span className="font-bold">{emp.name} ({emp.empNo})</span>
                    <span className="text-[11px] text-slate-500 font-normal">{emp.department} · {emp.position}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Section 4: 附件 (開課資訊、簽呈) */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-3">
            <Upload className="w-5 h-5 text-[#0056b3]" />
            <h2 className="text-lg font-bold text-slate-800">附件檔案 (開課資訊、簽呈上傳)</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <label className="cursor-pointer flex items-center gap-2 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg text-xs font-bold text-slate-700 transition-colors">
                <Upload className="w-4 h-4 text-blue-600" />
                <span>選擇上傳附件檔案 (PDF / 簽呈 / 講義)</span>
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-slate-400">支援 PDF、DOCX、XLSX、圖片格式</span>
            </div>

            {attachments.length > 0 && (
              <div className="space-y-2">
                {attachments.map((att, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold text-slate-800">{att.name}</span>
                      <span className="text-slate-400">({att.size})</span>
                    </div>
                    <span className="text-slate-400 font-mono">{att.uploadTime}</span>
                  </div>
                ))}
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">注意事項與開課說明備註</label>
              <textarea
                rows={3}
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="請輸入開課注意事項說明..."
                className="w-full px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-[#0056b3] hover:bg-[#004494] text-white text-sm font-bold rounded-lg shadow-md hover:shadow transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>儲存並建立課程 (CourseCreate.aspx.vb Submit)</span>
          </button>
        </div>
      </form>
    </div>
  );
};

interface CourseNoticePageProps {
  courses: Course[];
  employees: Employee[];
  onOpenSource: (fileKey: string) => void;
}

export const CourseNoticePage: React.FC<CourseNoticePageProps> = ({
  courses,
  employees,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || '');
  const [customNotes, setCustomNotes] = useState('請參訓同仁務必準時出席，並攜帶工號識別證以供現場刷卡簽到。');
  const [noticeSent, setNoticeSent] = useState(false);

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const targetEmployees = employees.filter(e => currentCourse?.targetEmployeeIds?.includes(e.id));

  const handleSendEmail = () => {
    setNoticeSent(true);
    setTimeout(() => setNoticeSent(false), 5000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">1-2. 課程管理 - 課程通知</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">CourseNotice.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            課程建立完成後，可點選發送 Email 通知參訓人員。通知內容包含：課程名稱、上課日期、上課時間、上課地點、注意事項。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('CourseNotice.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 CourseNotice.aspx / .vb</span>
        </button>
      </div>

      {noticeSent && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-3 rounded-lg flex items-center gap-2 shadow-sm animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-sm font-medium">
            ✅ 已成功發送開課通知 Email 至 {targetEmployees.length} 位參訓人員信箱！
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 課程選擇與發送控制 */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-800 border-b pb-2">選擇通知發送之課程</h2>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">選擇開課課程</label>
              <select
                value={selectedCourseId}
                onChange={e => setSelectedCourseId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:bg-white focus:ring-2 focus:ring-blue-500"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.date})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">
                參訓收件同仁清單 ({targetEmployees.length} 人)
              </label>
              <div className="max-h-40 overflow-y-auto p-2.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5">
                {targetEmployees.map(emp => (
                  <div key={emp.id} className="text-xs flex items-center justify-between text-slate-700 bg-white p-1.5 rounded border border-slate-100">
                    <span className="font-semibold">{emp.name} ({emp.empNo})</span>
                    <span className="text-slate-400 font-mono">{emp.email}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">自訂附加注意事項</label>
              <textarea
                rows={3}
                value={customNotes}
                onChange={e => setCustomNotes(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:bg-white"
              />
            </div>

            <button
              onClick={handleSendEmail}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-lg shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>✉ 立即發送 Email 通知參訓人員</span>
            </button>
          </div>
        </div>

        {/* Right: Email 範本與內容即時預覽 */}
        <div className="lg:col-span-7">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="text-base font-bold text-slate-800">Email 通知信件預覽 (Email Preview)</h2>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-mono font-bold">
                SMTP Mail Template
              </span>
            </div>

            <div className="border border-slate-200 rounded-lg p-5 bg-slate-50/50 space-y-4 text-slate-800 text-sm">
              <div className="border-b border-slate-200 pb-3 text-xs text-slate-600 space-y-1">
                <p><strong>收件者：</strong>{targetEmployees.map(e => `${e.name} <${e.email}>`).join(', ')}</p>
                <p><strong>主旨：</strong>【培訓通知】{currentCourse?.name}</p>
              </div>

              <div className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm space-y-3">
                <p className="font-semibold text-slate-700">各位同仁 大家好：</p>
                <p className="text-slate-600">
                  您已被指派參加下列教育訓練課程，請詳閱相關開課資訊並準時入席：
                </p>

                <div className="p-4 bg-blue-50/70 border-l-4 border-[#0056b3] rounded-r space-y-2 text-sm">
                  <p><strong>◆ 課程名稱：</strong><span className="text-[#0056b3] font-bold">{currentCourse?.name}</span></p>
                  <p><strong>◆ 上課日期：</strong><span>{currentCourse?.date}</span></p>
                  <p><strong>◆ 上課時間：</strong><span>{currentCourse?.startTime} ~ {currentCourse?.endTime}</span></p>
                  <p><strong>◆ 上課地點：</strong><span>{currentCourse?.location}</span></p>
                  <p><strong>◆ 授課方式：</strong><span>{currentCourse?.mode} ({currentCourse?.category})</span></p>
                  <p><strong>◆ 注意事項：</strong><span className="text-rose-600 font-medium">{customNotes || currentCourse?.notes}</span></p>
                </div>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-400">
                  ※ 本信件由企業教育訓練管理系統自動發送，請勿直接回覆此郵件。
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
