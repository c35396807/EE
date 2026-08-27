import React, { useState, useRef, useEffect } from 'react';
import { Course, Employee, CheckinRecord } from '../../types';
import { QrCode, CheckCircle2, UserCheck, Clock, ShieldCheck, Code, Zap } from 'lucide-react';

interface ClassCheckinPageProps {
  courses: Course[];
  employees: Employee[];
  checkins: CheckinRecord[];
  onAddCheckin: (checkin: CheckinRecord) => void;
  onOpenSource: (fileKey: string) => void;
}

export const ClassCheckinPage: React.FC<ClassCheckinPageProps> = ({
  courses,
  employees,
  checkins,
  onAddCheckin,
  onOpenSource
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id || 'CRS2026-001');
  const [barcodeInput, setBarcodeInput] = useState('');
  const [lastChecked, setLastChecked] = useState<{
    empNo: string;
    empName: string;
    department: string;
    time: string;
  } | null>(null);
  const [alertInfo, setAlertInfo] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const currentCourse = courses.find(c => c.id === selectedCourseId) || courses[0];
  const courseCheckins = checkins.filter(c => c.courseId === selectedCourseId);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleProcessBarcode = (codeToUse?: string) => {
    const rawCode = (codeToUse || barcodeInput).trim().toUpperCase();
    if (!rawCode) return;

    const matchedEmp = employees.find(e => e.barcode.toUpperCase() === rawCode || e.empNo.toUpperCase() === rawCode);
    const nowStr = new Date().toISOString().slice(0, 19).replace('T', ' ');

    if (matchedEmp) {
      // Check if already checked in
      const already = courseCheckins.some(c => c.empNo === matchedEmp.empNo);
      if (already) {
        setAlertInfo(`⚠️ 同仁 ${matchedEmp.name} (${matchedEmp.empNo}) 今日已完成簽到！請勿重複刷卡。`);
        setBarcodeInput('');
        return;
      }

      const newRecord: CheckinRecord = {
        id: `CHK${Date.now().toString().slice(-6)}`,
        courseId: selectedCourseId,
        empNo: matchedEmp.empNo,
        empName: matchedEmp.name,
        department: matchedEmp.department,
        checkinTime: nowStr,
        device: '條碼槍 (Scanner-01)'
      };

      onAddCheckin(newRecord);
      setLastChecked({
        empNo: matchedEmp.empNo,
        empName: matchedEmp.name,
        department: matchedEmp.department,
        time: nowStr
      });
      setAlertInfo(null);
    } else {
      setAlertInfo(`❌ 查無工號或條碼 [${rawCode}]，請確認條碼編號或重新感應！`);
    }

    setBarcodeInput('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleProcessBarcode();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">2-1. 簽到管理 - 上課簽到 (條碼刷卡)</h1>
            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded font-mono font-bold">ClassCheckin.aspx</span>
          </div>
          <p className="text-sm text-slate-500 mt-1">
            人員簽到採刷個人工號條碼方式簽到，簽到畫面即時顯示刷條碼後人員姓名、簽到時間。
          </p>
        </div>
        <button
          onClick={() => onOpenSource('ClassCheckin.aspx')}
          className="self-start sm:self-auto flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded border border-slate-300 transition-colors"
        >
          <Code className="w-3.5 h-3.5 text-blue-600" />
          <span>檢視 ClassCheckin.aspx / .vb</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: 條碼感應與刷卡操作 */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-[#0b3c6d] to-[#1e5799] p-6 rounded-xl text-white shadow-md space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-6 h-6 text-amber-300" />
                <h2 className="text-base font-bold tracking-wide">工號條碼掃描機感應區</h2>
              </div>
              <span className="text-[10px] bg-emerald-400 text-slate-950 font-bold px-2 py-0.5 rounded">
                掃描機連線中
              </span>
            </div>

            <div>
              <label className="block text-xs font-semibold text-blue-100 mb-1">當前簽到課程</label>
              <select
                value={selectedCourseId}
                onChange={e => {
                  setSelectedCourseId(e.target.value);
                  setLastChecked(null);
                  setAlertInfo(null);
                }}
                className="w-full px-3 py-2 text-sm bg-white text-slate-900 rounded-lg font-medium focus:ring-2 focus:ring-amber-400"
              >
                {courses.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.date})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-blue-100 mb-1">
                請刷入或鍵入工號條碼 (Barcode)
              </label>
              <div className="relative">
                <input
                  ref={inputRef}
                  type="text"
                  value={barcodeInput}
                  onChange={e => setBarcodeInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="例：A1001 (支援實體條碼槍或鍵盤輸入)"
                  className="w-full px-4 py-3 bg-white text-slate-900 text-center font-mono text-lg font-bold rounded-lg tracking-wider placeholder:text-slate-400 placeholder:text-xs placeholder:font-normal focus:ring-4 focus:ring-amber-300 focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => handleProcessBarcode()}
              className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm rounded-lg shadow transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>確認簽到 (Process Checkin)</span>
            </button>
          </div>

          {/* 快速模擬測試條碼點擊區 */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-xs font-bold text-slate-700">快速測試刷卡 (點擊模擬識別證刷入)</span>
              <span className="text-[10px] text-slate-400">點擊即刻簽到</span>
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pt-1">
              {employees.slice(0, 8).map(emp => {
                const isCheckedIn = courseCheckins.some(c => c.empNo === emp.empNo);
                return (
                  <button
                    key={emp.id}
                    onClick={() => handleProcessBarcode(emp.barcode)}
                    disabled={isCheckedIn}
                    className={`text-left p-2 rounded border text-xs flex flex-col transition-all ${
                      isCheckedIn
                        ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                        : 'bg-blue-50/50 hover:bg-blue-100 border-blue-200 text-blue-900 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{emp.name}</span>
                      {isCheckedIn ? (
                        <span className="text-[10px] text-emerald-600 font-bold">已簽</span>
                      ) : (
                        <span className="text-[10px] bg-blue-200 px-1 rounded font-mono">{emp.barcode}</span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-500">{emp.department}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 錯誤警告 */}
          {alertInfo && (
            <div className="p-3 bg-amber-50 border border-amber-300 text-amber-900 rounded-lg text-xs font-medium">
              {alertInfo}
            </div>
          )}

          {/* 刷卡成功即時資訊卡片 (符合要求：顯示刷條碼後人員姓名、簽到時間) */}
          {lastChecked && (
            <div className="p-4 bg-emerald-50 border-2 border-emerald-500 rounded-xl text-emerald-900 shadow-md space-y-2 animate-bounce-short">
              <div className="flex items-center gap-2 text-emerald-700">
                <CheckCircle2 className="w-6 h-6" />
                <h3 className="text-base font-bold">條碼刷卡成功！(Check-in Confirmed)</h3>
              </div>
              <div className="bg-white p-3 rounded-lg border border-emerald-200 space-y-1.5 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">學員姓名：</span>
                  <span className="font-bold text-lg text-slate-900">{lastChecked.empName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">工號條碼：</span>
                  <span className="font-mono font-bold text-blue-700">{lastChecked.empNo}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">所屬部門：</span>
                  <span className="text-slate-700">{lastChecked.department}</span>
                </div>
                <div className="flex justify-between items-center border-t pt-1.5">
                  <span className="text-slate-500">簽到時間：</span>
                  <span className="font-mono font-bold text-emerald-600">{lastChecked.time}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: 現場已簽到即時清單 (GridView) */}
        <div className="lg:col-span-7">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-800">現場簽到即時清單 (Check-in Live GridView)</h2>
                <p className="text-xs text-slate-500">{currentCourse.name}</p>
              </div>
              <span className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full font-bold">
                已簽到 {courseCheckins.length} 人
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 text-xs font-bold border-b border-slate-200">
                    <th className="p-3">工號 (條碼)</th>
                    <th className="p-3">學員姓名</th>
                    <th className="p-3">部門</th>
                    <th className="p-3">簽到時間</th>
                    <th className="p-3">設備</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {courseCheckins.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-slate-400 text-sm">
                        尚未有學員刷卡簽到，請刷入工號條碼進行簽到。
                      </td>
                    </tr>
                  ) : (
                    courseCheckins.map((chk, idx) => (
                      <tr key={chk.id || idx} className="hover:bg-blue-50/40 transition-colors">
                        <td className="p-3 font-mono font-bold text-blue-700">{chk.empNo}</td>
                        <td className="p-3 font-bold text-slate-800">{chk.empName}</td>
                        <td className="p-3 text-slate-600 text-xs">{chk.department}</td>
                        <td className="p-3 text-emerald-700 font-mono font-semibold text-xs">{chk.checkinTime}</td>
                        <td className="p-3 text-slate-400 text-xs">{chk.device}</td>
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
