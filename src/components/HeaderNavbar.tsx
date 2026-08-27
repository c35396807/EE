import React, { useState } from 'react';
import {
  BookOpen,
  QrCode,
  ClipboardCheck,
  FileText,
  CheckSquare,
  Smile,
  BarChart3,
  Shield,
  Code2,
  Download,
  UserCheck,
  ChevronDown,
  GraduationCap
} from 'lucide-react';
import { PageId, Employee } from '../types';
import { MENU_DEFINITIONS } from '../data/initialData';

interface HeaderNavbarProps {
  activePage: PageId;
  onNavigate: (pageId: PageId) => void;
  currentUser: Employee;
  employees: Employee[];
  onSwitchUser: (emp: Employee) => void;
  onOpenSourceModal: (fileKey?: string) => void;
  onDownloadProjectZip: () => void;
}

export const HeaderNavbar: React.FC<HeaderNavbarProps> = ({
  activePage,
  onNavigate,
  currentUser,
  employees,
  onSwitchUser,
  onOpenSourceModal,
  onDownloadProjectZip
}) => {
  const [hoveredMenuId, setHoveredMenuId] = useState<string | null>(null);

  const getMenuIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-4 h-4" />;
      case 'QrCode': return <QrCode className="w-4 h-4" />;
      case 'ClipboardCheck': return <ClipboardCheck className="w-4 h-4" />;
      case 'FileText': return <FileText className="w-4 h-4" />;
      case 'CheckSquare': return <CheckSquare className="w-4 h-4" />;
      case 'Smile': return <Smile className="w-4 h-4" />;
      case 'BarChart3': return <BarChart3 className="w-4 h-4" />;
      case 'Shield': return <Shield className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b-2 border-[#0056b3] shadow-md select-none">
      {/* Top Banner Row (500x81 Logo + User/Utility Controls) */}
      <div className="bg-[#0b3c6d] text-white flex flex-wrap items-center justify-between px-4 lg:px-6">
        {/* 500x81 Pixel Logo Area as strictly mandated by PDF */}
        <div className="w-[500px] max-w-full h-[81px] flex items-center shrink-0 py-1">
          <div className="flex items-center gap-3 w-full h-full bg-gradient-to-r from-[#072442] to-[#124b80] px-4 rounded border border-blue-900/50 shadow-inner">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-tr from-amber-400 to-amber-200 flex items-center justify-center text-[#0b3c6d] font-black text-2xl shadow">
              <GraduationCap className="w-7 h-7 text-[#0b3c6d]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-wide text-white drop-shadow-sm">企業教育訓練系統</span>
                <span className="text-[10px] bg-amber-400 text-slate-900 font-extrabold px-1.5 py-0.5 rounded tracking-tighter">ASP.NET VB.NET</span>
              </div>
              <span className="text-[11px] text-blue-200 font-mono tracking-wider">Enterprise Training & Sign-off Management System (500×81px)</span>
            </div>
          </div>
        </div>

        {/* Right Side Utility & Role Switcher */}
        <div className="flex items-center gap-3 py-2 flex-wrap justify-end">
          {/* Quick Switch User */}
          <div className="flex items-center gap-2 bg-blue-950/70 border border-blue-800 rounded-lg px-3 py-1.5">
            <UserCheck className="w-4 h-4 text-amber-300" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] text-blue-300 leading-none">身分模擬切換</span>
              <select
                className="bg-transparent text-white text-xs font-semibold focus:outline-none cursor-pointer"
                value={currentUser.id}
                onChange={(e) => {
                  const emp = employees.find(x => x.id === e.target.value);
                  if (emp) onSwitchUser(emp);
                }}
              >
                {employees.map(emp => (
                  <option key={emp.id} value={emp.id} className="text-slate-900">
                    {emp.name} ({emp.position} / {emp.empNo})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* View ASPX / VB.NET Code Button */}
          <button
            onClick={() => onOpenSourceModal()}
            className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white text-xs font-bold px-3 py-2 rounded shadow transition-all cursor-pointer"
            title="檢視 ASP.NET WebForm 前端.aspx 與後端.vb 程式碼"
          >
            <Code2 className="w-4 h-4 text-emerald-200" />
            <span>檢視 .aspx / .vb 原始碼</span>
          </button>

          {/* Download Full Project ZIP */}
          <button
            onClick={onDownloadProjectZip}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 text-xs font-bold px-3 py-2 rounded shadow transition-all cursor-pointer"
            title="一鍵打包下載完整 ASP.NET VB.NET 專案檔 (含所有.aspx/.vb/Web.config)"
          >
            <Download className="w-4 h-4 text-slate-950" />
            <span>下載 ASP.NET 專案包</span>
          </button>
        </div>
      </div>

      {/* Horizontal 2-Tier Dropdown Navigation Menu */}
      <nav className="bg-[#1a4971] text-white relative">
        <ul className="flex flex-wrap items-center list-none m-0 p-0 overflow-visible">
          {MENU_DEFINITIONS.map((menu) => {
            const isMenuExpanded = hoveredMenuId === menu.id;
            const hasActiveSub = menu.subMenus.some(sub => sub.id === activePage);

            return (
              <li
                key={menu.id}
                className="relative group"
                onMouseEnter={() => setHoveredMenuId(menu.id)}
                onMouseLeave={() => setHoveredMenuId(null)}
              >
                {/* 1st Tier Menu Item */}
                <button
                  type="button"
                  className={`flex items-center gap-1.5 px-4 py-3 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    hasActiveSub
                      ? 'bg-[#0f2e49] text-amber-300 border-b-2 border-amber-300'
                      : 'hover:bg-[#0f2e49] hover:text-amber-200 text-white'
                  }`}
                >
                  <span className="text-blue-300 group-hover:text-amber-300 transition-colors">
                    {getMenuIcon(menu.iconName)}
                  </span>
                  <span>{menu.name}</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isMenuExpanded ? 'rotate-180 text-amber-300' : 'text-blue-300'}`} />
                </button>

                {/* 2nd Tier Submenu (Auto-slides down smoothly on hover) */}
                <div
                  className={`absolute top-full left-0 min-w-[240px] bg-white text-slate-800 shadow-xl rounded-b-lg border-t-4 border-amber-400 py-1.5 transition-all duration-200 z-[100] ${
                    isMenuExpanded
                      ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                      : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                  }`}
                >
                  <ul className="list-none m-0 p-0">
                    {menu.subMenus.map((sub) => {
                      const isSubActive = activePage === sub.id;
                      return (
                        <li key={sub.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onNavigate(sub.id);
                              setHoveredMenuId(null);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between transition-all border-b border-slate-100 last:border-b-0 cursor-pointer ${
                              isSubActive
                                ? 'bg-blue-50 text-[#0056b3] font-bold pl-6 border-l-4 border-l-[#0056b3]'
                                : 'hover:bg-slate-50 hover:text-[#0056b3] hover:pl-6 text-slate-700'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-xs px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-mono">
                                {sub.sectionNo}
                              </span>
                              <span>{sub.name}</span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-mono">
                              .aspx
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};
