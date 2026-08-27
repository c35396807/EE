import React, { useState } from 'react';
import { HeaderNavbar } from './components/HeaderNavbar';
import { CourseCreatePage, CourseNoticePage } from './components/pages/CourseCreatePage';
import { ClassCheckinPage } from './components/pages/ClassCheckinPage';
import { CheckinStatsPage } from './components/pages/CheckinStatsPage';
import { ExamQuestionsPage, ExamRosterPage } from './components/pages/ExamQuestionsPage';
import { ReflectionWritePage, ReflectionQueryPage } from './components/pages/ReflectionWritePage';
import { ApprovalWorkflowPage } from './components/pages/ApprovalWorkflowPage';
import { SatisfactionSurveyPage, SatisfactionReportPage } from './components/pages/SatisfactionSurveyPage';
import { PdfExportPage, PermissionManagePage } from './components/pages/PdfExportPage';
import { CodeViewerModal } from './components/CodeViewerModal';

import {
  INITIAL_COURSES,
  INITIAL_EMPLOYEES,
  INITIAL_CHECKINS,
  INITIAL_QUESTIONS,
  INITIAL_NOTICES,
  INITIAL_REFLECTIONS,
  INITIAL_SURVEYS,
  INITIAL_EXAM_ATTENDEES
} from './data/initialData';

import { Course, Employee, CheckinRecord, ExamQuestion, CourseNotice, ReflectionReport, SatisfactionSurveyResponse, ExamAttendee, PageId } from './types';
import { Code, Download, Sparkles, FolderArchive, Layers, Info } from 'lucide-react';

export default function App() {
  // Navigation state using PageId
  const [currentPage, setCurrentPage] = useState<PageId>('CourseCreate');
  
  // User state
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [currentUser, setCurrentUser] = useState<Employee>(INITIAL_EMPLOYEES[0]); // 陳建豪 (一般同仁)

  // Data states
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [checkins, setCheckins] = useState<CheckinRecord[]>(INITIAL_CHECKINS);
  const [questions, setQuestions] = useState<ExamQuestion[]>(INITIAL_QUESTIONS);
  const [notices, setNotices] = useState<CourseNotice[]>(INITIAL_NOTICES);
  const [reflections, setReflections] = useState<ReflectionReport[]>(INITIAL_REFLECTIONS);
  const [surveys, setSurveys] = useState<SatisfactionSurveyResponse[]>(INITIAL_SURVEYS);
  const [examAttendees, setExamAttendees] = useState<ExamAttendee[]>(INITIAL_EXAM_ATTENDEES);

  // ASP.NET Code Viewer state
  const [codeModalOpen, setCodeModalOpen] = useState(false);
  const [activeCodeFileKey, setActiveCodeFileKey] = useState('CourseCreate.aspx');

  // Mapping current menu key to ASP.NET filename
  const getAspxForMenu = (pageId: PageId): string => {
    switch (pageId) {
      case 'CourseCreate': return 'CourseCreate.aspx';
      case 'CourseNotice': return 'CourseNotice.aspx';
      case 'ClassCheckin': return 'ClassCheckin.aspx';
      case 'CheckinStats': return 'CheckinStats.aspx';
      case 'ExamQuestions': return 'ExamQuestions.aspx';
      case 'ExamRoster': return 'ExamRoster.aspx';
      case 'ReflectionWrite': return 'ReflectionWrite.aspx';
      case 'ReflectionQuery': return 'ReflectionQuery.aspx';
      case 'ApprovalWorkflow': return 'ApprovalWorkflow.aspx';
      case 'SatisfactionSurvey': return 'SatisfactionSurvey.aspx';
      case 'SatisfactionReport': return 'SatisfactionReport.aspx';
      case 'PdfExport': return 'PdfExport.aspx';
      case 'PermissionManage': return 'PermissionManage.aspx';
      default: return 'Site.Master';
    }
  };

  const handleOpenSource = (fileKey?: string) => {
    setActiveCodeFileKey(fileKey || getAspxForMenu(currentPage));
    setCodeModalOpen(true);
  };

  // Handlers for state updates
  const handleAddCourse = (newCourse: Course) => {
    setCourses(prev => [newCourse, ...prev]);
  };

  const handleAddCheckin = (newCheckin: CheckinRecord) => {
    setCheckins(prev => [newCheckin, ...prev]);
  };

  const handleAddQuestion = (newQ: ExamQuestion) => {
    setQuestions(prev => [...prev, newQ]);
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const handleAddReflection = (report: ReflectionReport) => {
    setReflections(prev => [report, ...prev]);
  };

  const handleUpdateReflection = (updated: ReflectionReport) => {
    setReflections(prev => prev.map(r => (r.id === updated.id ? updated : r)));
  };

  const handleAddSurvey = (response: SatisfactionSurveyResponse) => {
    setSurveys(prev => [response, ...prev]);
  };

  const handleSendNotice = (notice: CourseNotice) => {
    setNotices(prev => [notice, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f8] text-slate-800 flex flex-col font-sans">
      {/* 頂部 Header 與 2 層水平下拉式選單 (固定頂部 500x81 Logo 與導覽) */}
      <HeaderNavbar
        activePage={currentPage}
        onNavigate={(pageId) => setCurrentPage(pageId)}
        currentUser={currentUser}
        employees={employees}
        onSwitchUser={(user) => setCurrentUser(user)}
        onOpenSourceModal={(fileKey) => handleOpenSource(fileKey)}
        onDownloadProjectZip={() => handleOpenSource('CourseCreate.aspx')}
      />

      {/* Main Content Area (With padding-top offset for fixed navbar) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 pt-[140px] sm:pt-[145px]">
        {/* Requirement Banner & Quick Actions */}
        <div className="mb-6 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-blue-800">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-amber-400 text-slate-950 font-extrabold text-xs px-2.5 py-0.5 rounded shadow-xs">
                ASP.NET (VB.NET) WebForm
              </span>
              <span className="text-xs bg-blue-500/30 text-blue-200 border border-blue-400/30 px-2 py-0.5 rounded font-mono">
                Site.Master · Web.config
              </span>
              <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                水平2層下拉式選單 · 獨立 .aspx / .vb 全數建立
              </span>
            </div>
            <p className="text-xs text-blue-200 leading-relaxed max-w-3xl">
              本系統完整實作「教育訓練管理系統」之 8 大模組、13 個獨立 .aspx 頁面與 .vb 後端程式。
              您可在此進行全真功能模擬操作，並可隨時檢視各頁面之 ASP.NET / VB.NET 原始碼或一鍵下載完整專案！
            </p>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto shrink-0">
            <button
              onClick={() => handleOpenSource(getAspxForMenu(currentPage))}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg shadow transition-all cursor-pointer"
            >
              <Code className="w-4 h-4" />
              <span>檢視本頁 ASP.NET / VB 代碼</span>
            </button>
            <button
              onClick={() => handleOpenSource('CourseCreate.aspx')}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 text-white text-xs font-bold rounded-lg shadow transition-all cursor-pointer"
            >
              <FolderArchive className="w-4 h-4" />
              <span>下載專案 (ZIP)</span>
            </button>
          </div>
        </div>

        {/* Dynamic Page Router based on Active Menu Selection */}
        {currentPage === 'CourseCreate' && (
          <CourseCreatePage
            courses={courses}
            employees={employees}
            onAddCourse={handleAddCourse}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'CourseNotice' && (
          <CourseNoticePage
            courses={courses}
            employees={employees}
            notices={notices}
            onSendNotice={handleSendNotice}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'ClassCheckin' && (
          <ClassCheckinPage
            courses={courses}
            employees={employees}
            checkins={checkins}
            onAddCheckin={handleAddCheckin}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'CheckinStats' && (
          <CheckinStatsPage
            courses={courses}
            employees={employees}
            checkins={checkins}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'ExamQuestions' && (
          <ExamQuestionsPage
            courses={courses}
            questions={questions}
            onAddQuestion={handleAddQuestion}
            onDeleteQuestion={handleDeleteQuestion}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'ExamRoster' && (
          <ExamRosterPage
            courses={courses}
            attendees={examAttendees}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'ReflectionWrite' && (
          <ReflectionWritePage
            courses={courses}
            currentUser={currentUser}
            reflections={reflections}
            onAddReflection={handleAddReflection}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'ReflectionQuery' && (
          <ReflectionQueryPage
            reflections={reflections}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'ApprovalWorkflow' && (
          <ApprovalWorkflowPage
            reflections={reflections}
            currentUser={currentUser}
            onUpdateReflection={handleUpdateReflection}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'SatisfactionSurvey' && (
          <SatisfactionSurveyPage
            courses={courses}
            currentUser={currentUser}
            surveys={surveys}
            onAddSurvey={handleAddSurvey}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'SatisfactionReport' && (
          <SatisfactionReportPage
            courses={courses}
            surveys={surveys}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'PdfExport' && (
          <PdfExportPage
            courses={courses}
            reflections={reflections}
            checkins={checkins}
            examAttendees={examAttendees}
            onOpenSource={handleOpenSource}
          />
        )}

        {currentPage === 'PermissionManage' && (
          <PermissionManagePage
            onOpenSource={handleOpenSource}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-6 border-t border-slate-800 mt-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <span className="font-bold text-slate-200">ASP.NET (VB.NET) 教育訓練管理系統 WebForm 專案</span>
            <span className="mx-2">|</span>
            <span>架構：ASP.NET WebForm (.aspx) + VB.NET (.vb) + Site.Master</span>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <button
              onClick={() => handleOpenSource('Site.Master')}
              className="hover:text-blue-400 transition-colors"
            >
              檢視母版頁 (Site.Master)
            </button>
            <button
              onClick={() => handleOpenSource('Web.config')}
              className="hover:text-blue-400 transition-colors"
            >
              檢視組態檔 (Web.config)
            </button>
          </div>
        </div>
      </footer>

      {/* ASP.NET Code Viewer / Downloader Modal */}
      <CodeViewerModal
        isOpen={codeModalOpen}
        activeFileKey={activeCodeFileKey}
        onClose={() => setCodeModalOpen(false)}
        onSelectFile={(key) => setActiveCodeFileKey(key)}
      />
    </div>
  );
}
