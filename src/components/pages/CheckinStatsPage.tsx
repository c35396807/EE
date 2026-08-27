import React, { useState } from 'react';
import { Course, Employee, CheckinRecord } from '../../types';
import { Users, UserCheck, UserX, Percent, Download, Code, Calendar, CheckCircle2, Clock } from 'lucide-react';

interface CheckinStatsPageProps {
  courses: Course[];
  employees: Employee[];
  checkins: CheckinRecord[];
  onOpenSource: (fileKey: string) => void;
}

export const CheckinStatsPage: React.FC<CheckinStatsPageProps> = ({
  courses,
  employees,
  checkins,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const courseCheckins = checkins.filter(c => c.courseId === selectedCourseId);

  // 應到名單 (Target employees)
  const targetEmployees = employees.filter(e => currentCourse?.targetEmployeeIds?.includes(e.id));
  const expectedCount = targetEmployees.length || 6;
  const actualCount = courseCheckins.length;
  const attendanceRate = expectedCount > 0 ? ((actualCount / expectedCount) * 100).toFixed(1) : '0';

  // 未到人員清單 (Target employees who have not checked in)
  const checkedEmpNos = new Set(courseCheckins.map(c => c.empNo));
  const absentEmployees = targetEmployees.filter(e => !checkedEmpNos.has(e.empNo));

  const handleExportCSV = () => {
    const rows = [
      ['課程名稱', currentCourse.name],
      ['課程日期', currentCourse.date],
      ['應到人數', expectedCount.toString()],
      ['實到人數', actualCount.toString()],
      ['出席率', `${attendanceRate}%`],
      [],
      ['=== 已簽到學員明細 ==='],
      ['工號', '姓名', '所屬部門', '簽到時間', '狀態'],
      ...courseCheckins.map(c => [c.empNo, c.empName, c.department, c.checkinTime, '已出席']),
      [],
      ['=== 尚未簽到學員名單 ==='],
      ['工號', '姓名', '所屬部門', '職稱', '狀態'],
      ...absentEmployees.map(a => [a.empNo, a.name, a.department, a.position, '未到 / 缺席'])
    ];

    const csvContent = '\uFEFF' + rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `簽到統計表_${currentCourse.code}_${currentCourse.date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">2-2. 簽到管理 - 簽到結果統計</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">CheckinStats.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            管理人員可以在後台查詢到當下簽到狀況，並顯示：應到人數、實到人數、已到人員簽到時間、未到人員。
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded shadow transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>匯出簽到統計 (Excel / CSV)</span>
          </button>
          <button
            onClick={() => onOpenSource('CheckinStats.aspx')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
          >
            <Code className="w-3.5 h-3.5 text-blue-600" />
            <span>檢視 CheckinStats.aspx / .vb</span>
          </button>
        </div>
      </div>

      {/* 課程選擇過濾列 */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="text-sm font-bold text-slate-700 whitespace-nowrap">選擇查詢課程：</label>
          <select
            value={selectedCourseId}
            onChange={e => setSelectedCourseId(e.target.value)}
            className="w-full sm:w-96 px-3 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg font-medium focus:bg-white focus:ring-2 focus:ring-blue-500"
          >
            {courses.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.date} · {c.location})
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs text-slate-500 font-medium">
          課程時間：{currentCourse?.date} {currentCourse?.startTime} ~ {currentCourse?.endTime}
        </div>
      </div>

      {/* 4 大核心統計指標卡片 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 應到人數 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">◆ 應到人數</p>
            <h3 className="text-3xl font-extrabold text-slate-800 mt-1">{expectedCount} <span className="text-sm font-normal text-slate-500">人</span></h3>
            <span className="text-[11px] text-blue-600 font-medium">依名冊指派受訓人數</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* 實到人數 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">◆ 實到人數</p>
            <h3 className="text-3xl font-extrabold text-emerald-600 mt-1">{actualCount} <span className="text-sm font-normal text-slate-500">人</span></h3>
            <span className="text-[11px] text-emerald-600 font-medium">條碼現場已刷卡</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        {/* 出席率 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider">出席率 (Attendance)</p>
            <h3 className="text-3xl font-extrabold text-indigo-600 mt-1">{attendanceRate}<span className="text-xl font-bold">%</span></h3>
            <div className="w-24 bg-slate-100 rounded-full h-1.5 mt-1 overflow-hidden">
              <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${Math.min(100, Number(attendanceRate))}%` }}></div>
            </div>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Percent className="w-6 h-6" />
          </div>
        </div>

        {/* 未到人員數 */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-rose-600 uppercase tracking-wider">◆ 未到人員</p>
            <h3 className="text-3xl font-extrabold text-rose-600 mt-1">{absentEmployees.length} <span className="text-sm font-normal text-slate-500">人</span></h3>
            <span className="text-[11px] text-rose-600 font-medium">尚未刷卡完成簽到</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600">
            <UserX className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* 資料展示區：已到人員簽到時間 vs 未到人員清單 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 已到人員簽到時間 (Left 7 cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h2 className="text-base font-bold text-slate-800">◆ 已到人員及簽到時間明細</h2>
              </div>
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                實到：{courseCheckins.length} 人
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 text-xs font-bold border-b border-slate-200">
                    <th className="p-2.5">工號</th>
                    <th className="p-2.5">姓名</th>
                    <th className="p-2.5">部門</th>
                    <th className="p-2.5">簽到時間</th>
                    <th className="p-2.5">狀態</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {courseCheckins.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-6 text-center text-slate-400 text-xs">
                        目前尚無同仁簽到記錄
                      </td>
                    </tr>
                  ) : (
                    courseCheckins.map((chk, idx) => (
                      <tr key={chk.id || idx} className="hover:bg-slate-50">
                        <td className="p-2.5 font-mono font-bold text-blue-700">{chk.empNo}</td>
                        <td className="p-2.5 font-bold text-slate-800">{chk.empName}</td>
                        <td className="p-2.5 text-slate-600 text-xs">{chk.department}</td>
                        <td className="p-2.5 font-mono text-emerald-700 font-bold text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3 text-emerald-600" />
                          {chk.checkinTime}
                        </td>
                        <td className="p-2.5">
                          <span className="px-2 py-0.5 text-[10px] bg-emerald-100 text-emerald-800 rounded font-bold">
                            準時出席
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 未到人員清單 (Right 5 cols) */}
        <div className="lg:col-span-5">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <UserX className="w-5 h-5 text-rose-600" />
                <h2 className="text-base font-bold text-slate-800">◆ 尚未簽到人員名單</h2>
              </div>
              <span className="text-xs bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded font-bold">
                未到：{absentEmployees.length} 人
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-600 text-xs font-bold border-b border-slate-200">
                    <th className="p-2.5">工號</th>
                    <th className="p-2.5">姓名</th>
                    <th className="p-2.5">部門</th>
                    <th className="p-2.5">出席狀態</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {absentEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="p-6 text-center text-emerald-600 font-bold text-xs">
                        🎉 全員到齊！無未到人員。
                      </td>
                    </tr>
                  ) : (
                    absentEmployees.map(emp => (
                      <tr key={emp.id} className="hover:bg-rose-50/40">
                        <td className="p-2.5 font-mono text-slate-600">{emp.empNo}</td>
                        <td className="p-2.5 font-bold text-slate-800">{emp.name}</td>
                        <td className="p-2.5 text-slate-500 text-xs">{emp.department}</td>
                        <td className="p-2.5">
                          <span className="px-2 py-0.5 text-[10px] bg-rose-100 text-rose-800 rounded font-bold animate-pulse">
                            未到 / 待簽
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
