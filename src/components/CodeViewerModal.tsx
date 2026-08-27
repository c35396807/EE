import React, { useState } from 'react';
import { ASPNET_WEBFORM_FILES, AspNetFile } from '../data/aspnetSourceCode';
import { X, Copy, Check, Download, FileCode, FolderArchive, Layers } from 'lucide-react';
import JSZip from 'jszip';

interface CodeViewerModalProps {
  isOpen: boolean;
  activeFileKey: string;
  onClose: () => void;
  onSelectFile: (fileKey: string) => void;
}

export const CodeViewerModal: React.FC<CodeViewerModalProps> = ({
  isOpen,
  activeFileKey,
  onClose,
  onSelectFile
}) => {
  const [copied, setCopied] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  if (!isOpen) return null;

  // Flatten .aspx and .vb files for easy tab selection
  interface DisplayFile {
    filename: string;
    description: string;
    content: string;
    type: 'aspx' | 'vb' | 'master' | 'config';
  }

  const allFiles: Record<string, DisplayFile> = {};

  Object.values(ASPNET_WEBFORM_FILES).forEach((f: AspNetFile) => {
    if (f.type === 'master') {
      allFiles['Site.Master'] = {
        filename: 'Site.Master',
        description: '母版頁面 (含 500x81px Logo 與 2 層水平下拉選單)',
        content: f.aspxCode,
        type: 'master'
      };
      if (f.vbCode) {
        allFiles['Site.Master.vb'] = {
          filename: 'Site.Master.vb',
          description: '母版頁面後端 VB.NET 程式',
          content: f.vbCode,
          type: 'vb'
        };
      }
    } else if (f.type === 'config') {
      allFiles[f.filename] = {
        filename: f.filename,
        description: f.description,
        content: f.aspxCode,
        type: 'config'
      };
    } else {
      // .aspx file
      allFiles[f.filename] = {
        filename: f.filename,
        description: `${f.title} 前端頁面`,
        content: f.aspxCode,
        type: 'aspx'
      };
      // .vb file
      if (f.vbCode) {
        const vbName = `${f.filename}.vb`;
        allFiles[vbName] = {
          filename: vbName,
          description: `${f.title} 後端 VB.NET 商務邏輯`,
          content: f.vbCode,
          type: 'vb'
        };
      }
    }
  });

  const currentFile = allFiles[activeFileKey] || allFiles['CourseCreate.aspx'] || Object.values(allFiles)[0];

  const handleCopy = () => {
    if (currentFile?.content) {
      navigator.clipboard.writeText(currentFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadSingleFile = () => {
    if (!currentFile) return;
    const blob = new Blob([currentFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = currentFile.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleDownloadFullZip = async () => {
    setIsExporting(true);
    try {
      const zip = new JSZip();
      const rootFolder = zip.folder('AspNetVbTrainingWeb');
      if (rootFolder) {
        Object.values(allFiles).forEach(file => {
          rootFolder.file(file.filename, file.content);
        });

        rootFolder.file(
          'README_VS_INSTRUCTIONS.txt',
          `========================================================================
ASP.NET (VB.NET) 教育訓練管理系統 WebForm 專案
========================================================================

【系統開發環境與技術架構】
1. 前端頁面：ASP.NET WebForm (.aspx)
2. 後端程式語言：VB.NET (.vb)
3. 母版架構：Site.Master (含 500x81px 頂部 Logo 與 2 層水平下拉式選單)
4. 組態檔：Web.config

【部署與開啟方式】
1. 開啟 Visual Studio 2019 / 2022。
2. 選擇「開啟專案/方案」或「開啟網站 (File -> Open -> Web Site)」。
3. 選擇此資料夾目錄。
4. 設定 CourseCreate.aspx 或 Default.aspx 為起始頁 (Set as Start Page)。
5. 按 F5 或 Ctrl+F5 即可在 IIS Express / Localhost 啟動運行！

【選單與獨立功能頁面對照表】
1-1. 課程建立 -> CourseCreate.aspx / CourseCreate.aspx.vb
1-2. 課程通知 -> CourseNotice.aspx / CourseNotice.aspx.vb
2-1. 上課簽到 (條碼刷卡) -> ClassCheckin.aspx / ClassCheckin.aspx.vb
2-2. 簽到結果統計 -> CheckinStats.aspx / CheckinStats.aspx.vb
3-1. 測驗考題建立 -> ExamQuestions.aspx / ExamQuestions.aspx.vb
3-2. 測驗名單建立 -> ExamRoster.aspx / ExamRoster.aspx.vb
4-1. 心得撰寫 -> ReflectionWrite.aspx / ReflectionWrite.aspx.vb
4-2. 心得查詢 -> ReflectionQuery.aspx / ReflectionQuery.aspx.vb
5-1. 簽核作業 (課級->理級->人資欣雯->總經理) -> ApprovalWorkflow.aspx / ApprovalWorkflow.aspx.vb
6-1. 滿意度調查 (1~5分) -> SatisfactionSurvey.aspx / SatisfactionSurvey.aspx.vb
7-1. 課程滿意度報表 -> SatisfactionReport.aspx / SatisfactionReport.aspx.vb
7-2. PDF 文件產出 -> PdfExport.aspx / PdfExport.aspx.vb
8-1. 權限管理 -> PermissionManage.aspx / PermissionManage.aspx.vb
`
        );
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'AspNetVb_TrainingWeb_FullProject.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err) {
      console.error('Failed to generate ZIP', err);
    } finally {
      setIsExporting(false);
    }
  };

  const fileEntries = Object.entries(allFiles);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 sm:p-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-6xl h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">ASP.NET (VB.NET) WebForm 原始碼檢視器與專案下載</h2>
                <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 px-2 py-0.5 rounded font-mono">
                  100% 符合 ASP.NET / VB.NET 規範
                </span>
              </div>
              <p className="text-xs text-slate-400">
                每一選項功能皆具備獨立的前端頁面 (.aspx) 與後端商務邏輯程式 (.vb)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadFullZip}
              disabled={isExporting}
              className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold rounded-lg shadow transition-all cursor-pointer"
            >
              <FolderArchive className="w-4 h-4" />
              <span>{isExporting ? '打包中...' : '一鍵下載完整 ASP.NET VB.NET 專案 (ZIP)'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left File Tree Sidebar */}
          <div className="w-64 sm:w-72 bg-slate-950 border-r border-slate-800 p-3 overflow-y-auto space-y-1">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1 flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-blue-400" />
              <span>專案檔案目錄清單 (.aspx / .vb)</span>
            </div>

            {fileEntries.map(([key, file]) => {
              const isActive = key === (currentFile?.filename || activeFileKey);
              const isVb = file.filename.endsWith('.vb');
              const isMaster = file.filename.includes('Master') || file.filename.includes('config');

              return (
                <button
                  key={key}
                  onClick={() => onSelectFile(file.filename)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-blue-600 text-white font-bold shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <span className="truncate">{file.filename}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-sans uppercase ${
                    isVb
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : isMaster
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  }`}>
                    {isVb ? 'VB' : isMaster ? 'Master/Cfg' : 'ASPX'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Code Content Pane */}
          <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
            {/* Code Toolbar */}
            <div className="flex items-center justify-between px-6 py-2.5 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-amber-300">{currentFile?.filename}</span>
                <span className="text-xs text-slate-400">({currentFile?.description})</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded border border-slate-700 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">已複製到剪貼簿</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>複製程式碼 (Copy)</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleDownloadSingleFile}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded border border-slate-700 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>下載此檔案</span>
                </button>
              </div>
            </div>

            {/* Code Text Area */}
            <div className="flex-1 p-4 overflow-auto bg-slate-950/80 font-mono text-xs text-slate-200 leading-relaxed select-text">
              <pre className="whitespace-pre">{currentFile?.content}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
