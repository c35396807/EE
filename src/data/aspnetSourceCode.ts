export interface AspNetFile {
  filename: string;
  type: 'aspx' | 'vb' | 'master' | 'config' | 'xml';
  title: string;
  description: string;
  aspxCode: string;
  vbCode?: string;
}

export const ASPNET_WEBFORM_FILES: Record<string, AspNetFile> = {
  'Site.Master': {
    filename: 'Site.Master',
    type: 'master',
    title: 'Site.Master (主版頁面 - 包含固定頂部500x81 Logo與水平2層下拉選單)',
    description: 'ASP.NET Master Page 負責整體網頁骨架、固定於頂部的 500x81 畫素 Logo 與 CSS 水平二層自動滑動下拉選單',
    aspxCode: `<%@ Master Language="VB" AutoEventWireup="false" CodeFile="Site.Master.vb" Inherits="SiteMaster" %>
<!DOCTYPE html>
<html lang="zh-TW">
<head runat="server">
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title><%: Page.Title %> - 企業教育訓練系統 (ASP.NET WebForm)</title>
    <link href="~/Content/bootstrap.min.css" rel="stylesheet" />
    <style>
        /* 表頭 Logo 及水平選單固定在最上方，不可隨捲動滑動 */
        .fixed-header-container {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            width: 100%;
            z-index: 1050;
            background: #ffffff;
            box-shadow: 0 2px 10px rgba(0,0,0,0.08);
            border-bottom: 2px solid #0056b3;
        }
        .header-logo-area {
            width: 500px;
            height: 81px;
            background: linear-gradient(135deg, #0b3c6d 0%, #1e5799 100%);
            display: flex;
            align-items: center;
            padding: 0 20px;
            color: #ffffff;
        }
        /* 水平二層下拉選單 (滑鼠移動到第1選單時自動下滑顯示第2層選單) */
        .nav-horizontal-menu {
            display: flex;
            list-style: none;
            margin: 0;
            padding: 0;
            background-color: #1a4971;
        }
        .nav-item-level1 {
            position: relative;
        }
        .nav-link-level1 {
            display: block;
            padding: 12px 20px;
            color: #ffffff;
            text-decoration: none;
            font-weight: 500;
            font-size: 15px;
            transition: background-color 0.2s ease;
            white-space: nowrap;
        }
        .nav-item-level1:hover .nav-link-level1 {
            background-color: #0f2e49;
            color: #ffd200;
        }
        /* 第2層子選單 - 滑鼠移至第1層時自動平滑展開 */
        .nav-submenu-level2 {
            display: block;
            opacity: 0;
            visibility: hidden;
            transform: translateY(-8px);
            transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
            position: absolute;
            top: 100%;
            left: 0;
            min-width: 200px;
            background: #ffffff;
            box-shadow: 0 8px 24px rgba(0,0,0,0.15);
            border-radius: 0 0 6px 6px;
            border-top: 3px solid #ffd200;
            list-style: none;
            padding: 6px 0;
            margin: 0;
            z-index: 1100;
        }
        .nav-item-level1:hover .nav-submenu-level2 {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        .nav-link-level2 {
            display: block;
            padding: 10px 18px;
            color: #333333;
            text-decoration: none;
            font-size: 14px;
            border-bottom: 1px solid #f0f0f0;
            transition: background 0.15s ease, padding-left 0.15s ease;
        }
        .nav-link-level2:hover {
            background-color: #f0f6ff;
            color: #0056b3;
            padding-left: 24px;
            font-weight: bold;
        }
        /* 內容顯示區，預留頂部固定標頭的高度空間 */
        .main-content-body {
            margin-top: 135px;
            padding: 25px;
            min-height: calc(100vh - 180px);
            background-color: #f8fafc;
        }
    </style>
    <asp:ContentPlaceHolder ID="head" runat="server">
    </asp:ContentPlaceHolder>
</head>
<body>
    <form id="form1" runat="server">
        <asp:ScriptManager ID="ScriptManager1" runat="server"></asp:ScriptManager>
        
        <!-- 表頭與水平下拉選單 (固定於頂部) -->
        <header class="fixed-header-container">
            <div class="d-flex align-items-center justify-content-between" style="background:#0b3c6d;">
                <!-- 500x81 畫素 Logo -->
                <div class="header-logo-area">
                    <img src="~/Images/logo_500x81.png" runat="server" alt="企業教育訓練系統 Logo (500x81)" style="width:500px; height:81px; object-fit:contain;" />
                </div>
                <div class="user-info-bar pe-4 text-white">
                    <span>當前使用者：<asp:Label ID="lblCurrentUserName" runat="server" Text="陳建志 (A1001)"></asp:Label></span>
                    <span class="ms-3 badge bg-warning text-dark"><asp:Label ID="lblUserRole" runat="server" Text="研發工程師"></asp:Label></span>
                </div>
            </div>

            <!-- 水平2層下拉式選單 -->
            <nav>
                <ul class="nav-horizontal-menu">
                    <!-- 1. 課程管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">課程管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="CourseCreate.aspx" class="nav-link-level2">1-1 課程建立</a></li>
                            <li><a href="CourseNotice.aspx" class="nav-link-level2">1-2 課程通知</a></li>
                        </ul>
                    </li>

                    <!-- 2. 簽到管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">簽到管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="ClassCheckin.aspx" class="nav-link-level2">2-1 上課簽到</a></li>
                            <li><a href="CheckinStats.aspx" class="nav-link-level2">2-2 簽到結果統計</a></li>
                        </ul>
                    </li>

                    <!-- 3. 測驗管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">測驗管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="ExamQuestions.aspx" class="nav-link-level2">3-1 測驗考題建立</a></li>
                            <li><a href="ExamRoster.aspx" class="nav-link-level2">3-2 測驗名單建立</a></li>
                        </ul>
                    </li>

                    <!-- 4. 心得管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">心得管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="ReflectionWrite.aspx" class="nav-link-level2">4-1 心得撰寫</a></li>
                            <li><a href="ReflectionQuery.aspx" class="nav-link-level2">4-2 心得查詢</a></li>
                        </ul>
                    </li>

                    <!-- 5. 簽核管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">簽核管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="ApprovalWorkflow.aspx" class="nav-link-level2">5-1 簽核作業</a></li>
                        </ul>
                    </li>

                    <!-- 6. 滿意度調查 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">滿意度調查 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="SatisfactionSurvey.aspx" class="nav-link-level2">6-1 滿意度調查</a></li>
                        </ul>
                    </li>

                    <!-- 7. 報表管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">報表管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="SatisfactionReport.aspx" class="nav-link-level2">7-1 課程滿意度</a></li>
                            <li><a href="PdfExport.aspx" class="nav-link-level2">7-2 PDF 文件產出</a></li>
                        </ul>
                    </li>

                    <!-- 8. 系統管理 -->
                    <li class="nav-item-level1">
                        <a href="javascript:void(0);" class="nav-link-level1">系統管理 ▼</a>
                        <ul class="nav-submenu-level2">
                            <li><a href="PermissionManage.aspx" class="nav-link-level2">8-1 權限管理</a></li>
                        </ul>
                    </li>
                </ul>
            </nav>
        </header>

        <!-- 資料顯示區 -->
        <main class="main-content-body">
            <div class="container-fluid">
                <asp:ContentPlaceHolder ID="MainContent" runat="server">
                </asp:ContentPlaceHolder>
            </div>
        </main>
    </form>
</body>
</html>`,
    vbCode: `Imports System

Partial Class SiteMaster
    Inherits MasterPage

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            ' 載入當前 Session 登入使用者身分
            If Session("UserNo") IsNot Nothing Then
                lblCurrentUserName.Text = String.Format("{0} ({1})", Session("UserName"), Session("UserNo"))
                lblUserRole.Text = Session("UserRole").ToString()
            Else
                lblCurrentUserName.Text = "陳建志 (A1001)"
                lblUserRole.Text = "研發部 - 資深工程師"
            End If
        End If
    End Sub
End Class`
  },

  'CourseCreate.aspx': {
    filename: 'CourseCreate.aspx',
    type: 'aspx',
    title: '1-1 課程管理 - 課程建立 (CourseCreate.aspx)',
    description: '建立課程名稱、日期、時間、地點、授課方式(內訓/外訓)、參訓人員名單勾選、課程類別、課後測驗、心得報告點選與附件上傳',
    aspxCode: `<%@ Page Title="1-1 課程建立" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="CourseCreate.aspx.vb" Inherits="CourseCreate" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .form-card { background:#fff; border-radius:8px; padding:24px; box-shadow:0 1px 3px rgba(0,0,0,0.1); border:1px solid #e2e8f0; }
        .req-star { color:#dc2626; font-weight:bold; }
    </style>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-journal-plus"></i> 1-1. 課程管理 - 課程建立</h3>
            <p class="text-muted mb-0">依據培訓計畫填寫開課資料、指定參訓員工、設定測驗與心得要求並上傳簽呈附件。</p>
        </div>
    </div>

    <asp:Panel ID="pnlAlert" runat="server" Visible="false" CssClass="alert alert-success alert-dismissible fade show">
        <asp:Label ID="lblMessage" runat="server"></asp:Label>
    </asp:Panel>

    <div class="form-card mb-4">
        <h5 class="fw-bold border-bottom pb-2 mb-3 text-primary">基本開課資料</h5>
        <div class="row g-3">
            <div class="col-md-8">
                <label class="form-label fw-bold">課程名稱 <span class="req-star">*</span></label>
                <asp:TextBox ID="txtCourseName" runat="server" CssClass="form-control" placeholder="請輸入完整課程名稱"></asp:TextBox>
                <asp:RequiredFieldValidator ID="rfvCourseName" runat="server" ControlToValidate="txtCourseName" ErrorMessage="請輸入課程名稱" ForeColor="Red" Display="Dynamic"></asp:RequiredFieldValidator>
            </div>
            <div class="col-md-4">
                <label class="form-label fw-bold">課程類別 <span class="req-star">*</span></label>
                <asp:DropDownList ID="ddlCategory" runat="server" CssClass="form-select">
                    <asp:ListItem Value="專業技術">專業技術</asp:ListItem>
                    <asp:ListItem Value="通識管理">通識管理</asp:ListItem>
                    <asp:ListItem Value="品質安全">品質安全</asp:ListItem>
                    <asp:ListItem Value="資訊安全">資訊安全</asp:ListItem>
                    <asp:ListItem Value="法規遵循">法規遵循</asp:ListItem>
                    <asp:ListItem Value="新人培訓">新人培訓</asp:ListItem>
                </asp:DropDownList>
            </div>

            <div class="col-md-4">
                <label class="form-label fw-bold">課程日期 <span class="req-star">*</span></label>
                <asp:TextBox ID="txtCourseDate" runat="server" TextMode="Date" CssClass="form-control"></asp:TextBox>
            </div>
            <div class="col-md-4">
                <label class="form-label fw-bold">開始時間 <span class="req-star">*</span></label>
                <asp:TextBox ID="txtStartTime" runat="server" TextMode="Time" CssClass="form-control" Text="09:00"></asp:TextBox>
            </div>
            <div class="col-md-4">
                <label class="form-label fw-bold">結束時間 <span class="req-star">*</span></label>
                <asp:TextBox ID="txtEndTime" runat="server" TextMode="Time" CssClass="form-control" Text="16:00"></asp:TextBox>
            </div>

            <div class="col-md-8">
                <label class="form-label fw-bold">上課地點 <span class="req-star">*</span></label>
                <asp:TextBox ID="txtLocation" runat="server" CssClass="form-control" placeholder="例：企業總部 7F 第一會議室 / Teams 線上教室"></asp:TextBox>
            </div>
            <div class="col-md-4">
                <label class="form-label fw-bold">授課方式 <span class="req-star">*</span></label>
                <asp:RadioButtonList ID="rblMode" runat="server" RepeatDirection="Horizontal" CssClass="d-flex gap-4 mt-2">
                    <asp:ListItem Value="內訓" Selected="True"> 內訓</asp:ListItem>
                    <asp:ListItem Value="外訓"> 外訓</asp:ListItem>
                </asp:RadioButtonList>
            </div>

            <div class="col-md-12">
                <label class="form-label fw-bold">講師姓名 / 授課單位</label>
                <asp:TextBox ID="txtInstructor" runat="server" CssClass="form-control" placeholder="例：張志遠 資深顧問"></asp:TextBox>
            </div>
        </div>

        <h5 class="fw-bold border-bottom pb-2 my-4 text-primary">考核與報告設定</h5>
        <div class="row g-3">
            <div class="col-md-6">
                <label class="form-label fw-bold">課後測驗 <span class="req-star">*</span></label>
                <asp:RadioButtonList ID="rblRequireExam" runat="server" RepeatDirection="Horizontal" CssClass="d-flex gap-4">
                    <asp:ListItem Value="1" Selected="True"> 設定課後需測驗</asp:ListItem>
                    <asp:ListItem Value="0"> 無需測驗</asp:ListItem>
                </asp:RadioButtonList>
            </div>
            <div class="col-md-6">
                <label class="form-label fw-bold">心得報告 <span class="req-star">*</span></label>
                <asp:RadioButtonList ID="rblRequireReport" runat="server" RepeatDirection="Horizontal" CssClass="d-flex gap-4">
                    <asp:ListItem Value="1" Selected="True"> 設定課後需撰寫心得報告</asp:ListItem>
                    <asp:ListItem Value="0"> 無需撰寫</asp:ListItem>
                </asp:RadioButtonList>
            </div>
        </div>

        <h5 class="fw-bold border-bottom pb-2 my-4 text-primary">參訓人員名單勾選</h5>
        <div class="table-responsive border rounded p-3 mb-3 bg-light" style="max-height: 240px; overflow-y: auto;">
            <asp:CheckBoxList ID="cblEmployees" runat="server" RepeatColumns="3" RepeatDirection="Horizontal" CssClass="w-100" CellPadding="5">
            </asp:CheckBoxList>
        </div>

        <h5 class="fw-bold border-bottom pb-2 my-4 text-primary">附件檔案 (開課資訊、簽呈)</h5>
        <div class="row g-3">
            <div class="col-md-8">
                <asp:FileUpload ID="fileUploadAttachment" runat="server" CssClass="form-control" AllowMultiple="true" />
                <small class="text-muted">支援 PDF, Word, Excel, 圖片檔</small>
            </div>
            <div class="col-md-12">
                <label class="form-label fw-bold">注意事項與備註說明</label>
                <asp:TextBox ID="txtNotes" runat="server" TextMode="MultiLine" Rows="3" CssClass="form-control" placeholder="請填寫開課注意事項..."></asp:TextBox>
            </div>
        </div>

        <div class="mt-4 pt-3 border-top d-flex gap-2">
            <asp:Button ID="btnSubmit" runat="server" Text="儲存並建立課程" CssClass="btn btn-primary px-4" />
            <asp:Button ID="btnReset" runat="server" Text="重填" CssClass="btn btn-outline-secondary px-3" CausesValidation="false" />
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data
Imports System.Data.SqlClient

Partial Class CourseCreate
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            txtCourseDate.Text = DateTime.Now.AddDays(7).ToString("yyyy-MM-dd")
            LoadEmployeeCheckList()
        End If
    End Sub

    Private Sub LoadEmployeeCheckList()
        ' 載入員工名單供多選
        cblEmployees.Items.Clear()
        cblEmployees.Items.Add(New ListItem("A1001 陳建志 (研發軟體課)", "EMP001"))
        cblEmployees.Items.Add(New ListItem("A1002 林雅婷 (研發軟體課)", "EMP002"))
        cblEmployees.Items.Add(New ListItem("A1003 張家豪 (研發硬體課)", "EMP003"))
        cblEmployees.Items.Add(New ListItem("A1004 黃俊傑 (品保測試課)", "EMP004"))
        cblEmployees.Items.Add(New ListItem("A1005 李佩玲 (軟體課長)", "EMP005"))
        cblEmployees.Items.Add(New ListItem("A1006 王宗翰 (研發經理)", "EMP006"))
        cblEmployees.Items.Add(New ListItem("A1010 趙子豪 (營運企劃部)", "EMP010"))
    End Sub

    Protected Sub btnSubmit_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnSubmit.Click
        Try
            Dim courseName As String = txtCourseName.Text.Trim()
            Dim courseDate As String = txtCourseDate.Text
            Dim startTime As String = txtStartTime.Text
            Dim endTime As String = txtEndTime.Text
            Dim location As String = txtLocation.Text.Trim()
            Dim mode As String = rblMode.SelectedValue
            Dim category As String = ddlCategory.SelectedValue
            Dim requireExam As Boolean = (rblRequireExam.SelectedValue = "1")
            Dim requireReport As Boolean = (rblRequireReport.SelectedValue = "1")

            ' 收集選取的參訓員工
            Dim selectedEmployees As New List(Of String)()
            For Each item As ListItem In cblEmployees.Items
                If item.Selected Then
                    selectedEmployees.Add(item.Value)
                End If
            Next

            ' 儲存邏輯 (呼叫後端預存程序或資料庫寫入)
            ' ExecuteNonQueryInsertCourse(...)

            lblMessage.Text = String.Format("課程「{0}」建立成功！共指派 {1} 名同仁參訓。", courseName, selectedEmployees.Count)
            pnlAlert.Visible = True
        Catch ex As Exception
            lblMessage.Text = "儲存失敗：" & ex.Message
            pnlAlert.CssClass = "alert alert-danger"
            pnlAlert.Visible = True
        End Try
    End Sub
End Class`
  },

  'CourseNotice.aspx': {
    filename: 'CourseNotice.aspx',
    type: 'aspx',
    title: '1-2 課程管理 - 課程通知 (CourseNotice.aspx)',
    description: '課程建立完成後，點選發送 Email 通知參訓人員。通知內容包含：課程名稱、上課日期、上課時間、上課地點、注意事項。',
    aspxCode: `<%@ Page Title="1-2 課程通知" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="CourseNotice.aspx.vb" Inherits="CourseNotice" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-envelope-paper"></i> 1-2. 課程管理 - 課程通知</h3>
            <p class="text-muted mb-0">課程建立完成後，可點選發送 Email 通知參訓人員（含課程名稱、上課日期、上課時間、上課地點、注意事項）。</p>
        </div>
    </div>

    <asp:Panel ID="pnlNoticeStatus" runat="server" Visible="false" CssClass="alert alert-success alert-dismissible fade show">
        <asp:Label ID="lblStatusMsg" runat="server"></asp:Label>
    </asp:Panel>

    <div class="row g-4">
        <div class="col-lg-5">
            <div class="card shadow-sm border-0 p-3">
                <h5 class="fw-bold text-primary mb-3">選擇待發送通知之課程</h5>
                <div class="mb-3">
                    <label class="form-label fw-bold">選擇課程</label>
                    <asp:DropDownList ID="ddlCourseSelect" runat="server" CssClass="form-select" AutoPostBack="true" OnSelectedIndexChanged="ddlCourseSelect_SelectedIndexChanged">
                    </asp:DropDownList>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-bold">收件人員清單 (依課程名單載入)</label>
                    <div class="border rounded p-2 bg-light" style="max-height: 200px; overflow-y: auto;">
                        <asp:CheckBoxList ID="cblRecipients" runat="server" CssClass="w-100"></asp:CheckBoxList>
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-bold">附加說明與注意事項</label>
                    <asp:TextBox ID="txtCustomNotes" runat="server" TextMode="MultiLine" Rows="3" CssClass="form-control" Text="請同仁準時出席並攜帶工號識別證以供現場條碼刷卡簽到。"></asp:TextBox>
                </div>

                <asp:Button ID="btnSendEmail" runat="server" Text="✉ 發送 Email 通知參訓人員" CssClass="btn btn-success w-100 py-2 fw-bold" />
            </div>
        </div>

        <div class="col-lg-7">
            <div class="card shadow-sm border-0 p-3 bg-white">
                <h5 class="fw-bold text-dark border-bottom pb-2 mb-3">Email 通知信件即時預覽 (Email Template Preview)</h5>
                
                <div class="p-4 border rounded bg-light">
                    <div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                        <span class="text-muted font-monospace">主旨：【培訓開課通知】<asp:Label ID="lblMailSubject" runat="server" Text="ASP.NET 企業級系統架構與資訊安全防護實務"></asp:Label></span>
                        <span class="badge bg-primary">自動排版範本</span>
                    </div>

                    <div style="line-height: 1.8; color: #333;">
                        <p>各位同仁 大家好：</p>
                        <p>您已被指派參加以下教育訓練課程，請詳閱開課資訊並準時出席：</p>
                        
                        <div class="p-3 my-3 bg-white border-start border-primary border-4 rounded">
                            <p class="mb-1"><strong>◆ 課程名稱：</strong><asp:Label ID="lblMailCourseName" runat="server" CssClass="text-primary fw-bold"></asp:Label></p>
                            <p class="mb-1"><strong>◆ 上課日期：</strong><asp:Label ID="lblMailDate" runat="server"></asp:Label></p>
                            <p class="mb-1"><strong>◆ 上課時間：</strong><asp:Label ID="lblMailTime" runat="server"></asp:Label></p>
                            <p class="mb-1"><strong>◆ 上課地點：</strong><asp:Label ID="lblMailLocation" runat="server"></asp:Label></p>
                            <p class="mb-0"><strong>◆ 注意事項：</strong><asp:Label ID="lblMailNotes" runat="server" CssClass="text-danger"></asp:Label></p>
                        </div>

                        <p class="text-muted small">※ 本通知由「企業教育訓練管理系統」自動發送，請勿直接回覆此郵件。</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Net.Mail

Partial Class CourseNotice
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            BindCourseDropdown()
            UpdateEmailPreview()
        End If
    End Sub

    Private Sub BindCourseDropdown()
        ddlCourseSelect.Items.Clear()
        ddlCourseSelect.Items.Add(New ListItem("ASP.NET 企業級系統架構與資訊安全防護實務 (2026-09-10)", "CRS2026-001"))
        ddlCourseSelect.Items.Add(New ListItem("中階主管領導力發展與跨部門溝通工作坊 (2026-09-18)", "CRS2026-002"))
        ddlCourseSelect.Items.Add(New ListItem("ISO 27001:2022 資訊安全管理系統內部稽核員 (2026-09-25)", "CRS2026-003"))
    End Sub

    Protected Sub ddlCourseSelect_SelectedIndexChanged(ByVal sender As Object, ByVal e As EventArgs)
        UpdateEmailPreview()
    End Sub

    Private Sub UpdateEmailPreview()
        If ddlCourseSelect.SelectedValue = "CRS2026-001" Then
            lblMailCourseName.Text = "ASP.NET 企業級系統架構與資訊安全防護實務"
            lblMailDate.Text = "2026-09-10"
            lblMailTime.Text = "09:00 ~ 16:00"
            lblMailLocation.Text = "企業總部 7F 第一多功能階梯教室"
            lblMailNotes.Text = "請攜帶工號識別證進行條碼簽到，並備妥筆電以利實機演練。"
        Else
            lblMailCourseName.Text = ddlCourseSelect.SelectedItem.Text
            lblMailDate.Text = "2026-09-18"
            lblMailTime.Text = "13:30 ~ 17:30"
            lblMailLocation.Text = "企管培訓中心 3F 研討室A"
            lblMailNotes.Text = "請準時入席，課後需填寫滿意度調查及心得報告。"
        End If
        lblMailSubject.Text = lblMailCourseName.Text
    End Sub

    Protected Sub btnSendEmail_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnSendEmail.Click
        ' 發送 Mail 邏輯
        lblStatusMsg.Text = String.Format("已成功寄發開課通知信件至指定學員信箱（共 6 封），課程：{0}", lblMailCourseName.Text)
        pnlNoticeStatus.Visible = True
    End Sub
End Class`
  },

  'ClassCheckin.aspx': {
    filename: 'ClassCheckin.aspx',
    type: 'aspx',
    title: '2-1 簽到管理 - 上課簽到 (ClassCheckin.aspx)',
    description: '人員簽到採刷個人工號條碼方式簽到，簽到畫面需顯示刷條碼後人員姓名、簽到時間。',
    aspxCode: `<%@ Page Title="2-1 上課簽到" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="ClassCheckin.aspx.vb" Inherits="ClassCheckin" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .barcode-box { background: linear-gradient(135deg, #1e3a8a, #3b82f6); color: white; border-radius: 12px; padding: 24px; }
        .stamp-success { border: 2px dashed #16a34a; background: #f0fdf4; border-radius: 8px; padding: 16px; animation: pulse 0.5s ease; }
    </style>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-upc-scan"></i> 2-1. 簽到管理 - 上課簽到 (條碼刷卡)</h3>
            <p class="text-muted mb-0">人員簽到採刷個人工號條碼方式簽到，簽到畫面即時顯示刷條碼後人員姓名、簽到時間。</p>
        </div>
    </div>

    <div class="row g-4">
        <!-- 條碼輸入與即時刷卡區 -->
        <div class="col-lg-5">
            <div class="barcode-box shadow-sm mb-4">
                <h5 class="fw-bold mb-3"><i class="bi bi-upc"></i> 工號條碼掃描機感應區</h5>
                <p class="small text-white-50">請以實體條碼槍直接對準識別證條碼刷入，或於輸入框鍵入工號後按 Enter 簽到。</p>

                <div class="mb-3">
                    <label class="form-label text-white">當前上課課程</label>
                    <asp:DropDownList ID="ddlCheckinCourse" runat="server" CssClass="form-select bg-white text-dark">
                        <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務</asp:ListItem>
                    </asp:DropDownList>
                </div>

                <div class="mb-3">
                    <label class="form-label text-white">請刷入或輸入工號條碼 (Barcode)</label>
                    <asp:TextBox ID="txtBarcode" runat="server" CssClass="form-control form-control-lg font-monospace text-center fw-bold" placeholder="例如：A1001" AutoPostBack="true" OnTextChanged="txtBarcode_TextChanged"></asp:TextBox>
                </div>

                <asp:Button ID="btnDoCheckin" runat="server" Text="確認簽到 (PostBack)" CssClass="btn btn-warning w-100 fw-bold py-2" />
            </div>

            <!-- 刷條碼後即時顯示資訊 -->
            <asp:Panel ID="pnlLastSuccess" runat="server" Visible="false" CssClass="stamp-success">
                <div class="d-flex align-items-center">
                    <div class="fs-1 text-success me-3"><i class="bi bi-check-circle-fill"></i></div>
                    <div>
                        <h5 class="fw-bold text-success mb-1">簽到成功！</h5>
                        <p class="mb-0"><strong>姓名：</strong><asp:Label ID="lblLastEmpName" runat="server" CssClass="fs-5 fw-bold text-dark"></asp:Label></p>
                        <p class="mb-0"><strong>工號：</strong><asp:Label ID="lblLastEmpNo" runat="server"></asp:Label> (部門：<asp:Label ID="lblLastDept" runat="server"></asp:Label>)</p>
                        <p class="mb-0"><strong>簽到時間：</strong><asp:Label ID="lblLastCheckinTime" runat="server" CssClass="text-primary fw-bold"></asp:Label></p>
                    </div>
                </div>
            </asp:Panel>
        </div>

        <!-- 現場已簽到即時清單 -->
        <div class="col-lg-7">
            <div class="card shadow-sm border-0 p-3">
                <div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                    <h5 class="fw-bold text-primary mb-0">即時簽到紀錄列表 (GridView)</h5>
                    <span class="badge bg-success">即時連線中</span>
                </div>

                <asp:GridView ID="gvCheckinList" runat="server" AutoGenerateColumns="False" CssClass="table table-hover table-bordered align-middle">
                    <Columns>
                        <asp:BoundField DataField="empNo" HeaderText="工號" ItemStyle-Width="15%" />
                        <asp:BoundField DataField="empName" HeaderText="學員姓名" ItemStyle-Width="20%" ItemStyle-Font-Bold="true" />
                        <asp:BoundField DataField="department" HeaderText="所屬部門" ItemStyle-Width="30%" />
                        <asp:BoundField DataField="checkinTime" HeaderText="簽到時間" ItemStyle-Width="25%" ItemStyle-CssClass="text-primary fw-bold" />
                        <asp:BoundField DataField="device" HeaderText="簽到設備" ItemStyle-Width="10%" />
                    </Columns>
                    <HeaderStyle CssClass="table-light" />
                </asp:GridView>
            </div>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data

Partial Class ClassCheckin
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            BindCheckinGrid()
        End If
    End Sub

    Protected Sub txtBarcode_TextChanged(ByVal sender As Object, ByVal e As EventArgs)
        ProcessBarcodeCheckin()
    End Sub

    Protected Sub btnDoCheckin_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnDoCheckin.Click
        ProcessBarcodeCheckin()
    End Sub

    Private Sub ProcessBarcodeCheckin()
        Dim code As String = txtBarcode.Text.Trim().ToUpper()
        If String.IsNullOrEmpty(code) Then Return

        ' 模擬比對工號條碼
        Dim empName As String = "陳建志"
        Dim dept As String = "研發部軟體課"

        Select Case code
            Case "A1001" : empName = "陳建志" : dept = "研發部軟體課"
            Case "A1002" : empName = "林雅婷" : dept = "研發部軟體課"
            Case "A1003" : empName = "張家豪" : dept = "研發部硬體課"
            Case "A1004" : empName = "黃俊傑" : dept = "品保部測試課"
            Case "A1005" : empName = "李佩玲" : dept = "研發部軟體課"
            Case Else
                empName = "參訓同仁 (" & code & ")"
                dept = "業務部"
        End Select

        Dim nowStr As String = DateTime.Now.ToString("yyyy-MM-dd HH:mm:ss")
        lblLastEmpNo.Text = code
        lblLastEmpName.Text = empName
        lblLastDept.Text = dept
        lblLastCheckinTime.Text = nowStr
        pnlLastSuccess.Visible = True

        ' 寫入資料庫並重新整理 GridView
        ' InsertCheckin(code, empName, dept, nowStr)
        BindCheckinGrid()

        txtBarcode.Text = ""
        txtBarcode.Focus()
    End Sub

    Private Sub BindCheckinGrid()
        ' 綁定簽到紀錄
        Dim dt As New DataTable()
        dt.Columns.Add("empNo")
        dt.Columns.Add("empName")
        dt.Columns.Add("department")
        dt.Columns.Add("checkinTime")
        dt.Columns.Add("device")

        dt.Rows.Add("A1001", "陳建志", "研發部軟體課", "2026-09-10 08:48:22", "條碼槍")
        dt.Rows.Add("A1002", "林雅婷", "研發部軟體課", "2026-09-10 08:52:14", "條碼槍")
        dt.Rows.Add("A1004", "黃俊傑", "品保部測試課", "2026-09-10 08:55:40", "條碼槍")
        dt.Rows.Add("A1005", "李佩玲", "研發部軟體課", "2026-09-10 08:58:05", "條碼槍")

        gvCheckinList.DataSource = dt
        gvCheckinList.DataBind()
    End Sub
End Class`
  },

  'CheckinStats.aspx': {
    filename: 'CheckinStats.aspx',
    type: 'aspx',
    title: '2-2 簽到管理 - 簽到結果統計 (CheckinStats.aspx)',
    description: '管理人員可以在後台查詢到當下簽到狀況，並顯示：應到人數、實到人數、已到人員簽到時間、未到人員清單。',
    aspxCode: `<%@ Page Title="2-2 簽到結果統計" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="CheckinStats.aspx.vb" Inherits="CheckinStats" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .stat-card { border-radius: 8px; padding: 20px; color: #fff; }
    </style>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-pie-chart"></i> 2-2. 簽到管理 - 簽到結果統計</h3>
            <p class="text-muted mb-0">管理人員可以在後台查詢到當下簽到狀況，並顯示應到人數、實到人數、已到人員簽到時間與未到人員清單。</p>
        </div>
    </div>

    <!-- 課程篩選列 -->
    <div class="card shadow-sm border-0 p-3 mb-4">
        <div class="row g-3 align-items-end">
            <div class="col-md-6">
                <label class="form-label fw-bold">查詢課程</label>
                <asp:DropDownList ID="ddlCourseFilter" runat="server" CssClass="form-select" AutoPostBack="true" OnSelectedIndexChanged="ddlCourseFilter_SelectedIndexChanged">
                    <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務 (2026-09-10)</asp:ListItem>
                    <asp:ListItem Value="CRS2026-002">中階主管領導力發展與跨部門溝通工作坊 (2026-09-18)</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-3">
                <asp:Button ID="btnExportExcel" runat="server" Text="匯出簽到統計表 (Excel)" CssClass="btn btn-outline-success w-100" />
            </div>
        </div>
    </div>

    <!-- 4 個重點數據指標卡片 (應到人數、實到人數、出席率、未到人數) -->
    <div class="row g-3 mb-4">
        <div class="col-md-3">
            <div class="stat-card bg-primary">
                <div class="small text-white-50">應到人數</div>
                <div class="fs-2 fw-bold"><asp:Label ID="lblExpectedCount" runat="server" Text="6"></asp:Label> <span class="fs-6">人</span></div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-card bg-success">
                <div class="small text-white-50">實到人數</div>
                <div class="fs-2 fw-bold"><asp:Label ID="lblActualCount" runat="server" Text="4"></asp:Label> <span class="fs-6">人</span></div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-card bg-info">
                <div class="small text-white-50">出席率</div>
                <div class="fs-2 fw-bold"><asp:Label ID="lblAttendanceRate" runat="server" Text="66.7%"></asp:Label></div>
            </div>
        </div>
        <div class="col-md-3">
            <div class="stat-card bg-danger">
                <div class="small text-white-50">未到人員</div>
                <div class="fs-2 fw-bold"><asp:Label ID="lblAbsentCount" runat="server" Text="2"></asp:Label> <span class="fs-6">人</span></div>
            </div>
        </div>
    </div>

    <div class="row g-4">
        <!-- 已到人員簽到時間清單 -->
        <div class="col-lg-7">
            <div class="card shadow-sm border-0 p-3">
                <h5 class="fw-bold text-success border-bottom pb-2 mb-3">✓ 已到人員及簽到時間明細</h5>
                <asp:GridView ID="gvPresentList" runat="server" AutoGenerateColumns="False" CssClass="table table-sm table-hover align-middle">
                    <Columns>
                        <asp:BoundField DataField="empNo" HeaderText="工號" />
                        <asp:BoundField DataField="empName" HeaderText="姓名" ItemStyle-Font-Bold="true" />
                        <asp:BoundField DataField="department" HeaderText="部門" />
                        <asp:BoundField DataField="checkinTime" HeaderText="簽到時間" ItemStyle-CssClass="text-success fw-bold" />
                    </Columns>
                    <HeaderStyle CssClass="table-light" />
                </asp:GridView>
            </div>
        </div>

        <!-- 未到人員清單 -->
        <div class="col-lg-5">
            <div class="card shadow-sm border-0 p-3">
                <h5 class="fw-bold text-danger border-bottom pb-2 mb-3">✗ 尚未簽到人員清單</h5>
                <asp:GridView ID="gvAbsentList" runat="server" AutoGenerateColumns="False" CssClass="table table-sm table-hover align-middle">
                    <Columns>
                        <asp:BoundField DataField="empNo" HeaderText="工號" />
                        <asp:BoundField DataField="empName" HeaderText="姓名" ItemStyle-Font-Bold="true" />
                        <asp:BoundField DataField="department" HeaderText="部門" />
                        <asp:BoundField DataField="status" HeaderText="狀態" ItemStyle-CssClass="badge bg-danger mt-1" />
                    </Columns>
                    <HeaderStyle CssClass="table-light" />
                </asp:GridView>
            </div>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data

Partial Class CheckinStats
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            LoadStatistics()
        End If
    End Sub

    Protected Sub ddlCourseFilter_SelectedIndexChanged(ByVal sender As Object, ByVal e As EventArgs)
        LoadStatistics()
    End Sub

    Private Sub LoadStatistics()
        ' 模擬載入出席數據
        lblExpectedCount.Text = "6"
        lblActualCount.Text = "4"
        lblAttendanceRate.Text = "66.7%"
        lblAbsentCount.Text = "2"

        ' 已到人員 DataTable
        Dim dtPresent As New DataTable()
        dtPresent.Columns.Add("empNo")
        dtPresent.Columns.Add("empName")
        dtPresent.Columns.Add("department")
        dtPresent.Columns.Add("checkinTime")

        dtPresent.Rows.Add("A1001", "陳建志", "研發部軟體課", "2026-09-10 08:48:22")
        dtPresent.Rows.Add("A1002", "林雅婷", "研發部軟體課", "2026-09-10 08:52:14")
        dtPresent.Rows.Add("A1004", "黃俊傑", "品保部測試課", "2026-09-10 08:55:40")
        dtPresent.Rows.Add("A1005", "李佩玲", "研發部軟體課", "2026-09-10 08:58:05")

        gvPresentList.DataSource = dtPresent
        gvPresentList.DataBind()

        ' 未到人員 DataTable
        Dim dtAbsent As New DataTable()
        dtAbsent.Columns.Add("empNo")
        dtAbsent.Columns.Add("empName")
        dtAbsent.Columns.Add("department")
        dtAbsent.Columns.Add("status")

        dtAbsent.Rows.Add("A1003", "張家豪", "研發部硬體課", "未簽到")
        dtAbsent.Rows.Add("A1010", "趙子豪", "營運企劃部", "未簽到")

        gvAbsentList.DataSource = dtAbsent
        gvAbsentList.DataBind()
    End Sub
End Class`
  },

  'ExamQuestions.aspx': {
    filename: 'ExamQuestions.aspx',
    type: 'aspx',
    title: '3-1 測驗管理 - 測驗考題建立 (ExamQuestions.aspx)',
    description: '針對課程建立測驗題目，欄位包含：課程名稱、考題類型(是非/選擇)、考題題目、選項內容、考題解答、配分。',
    aspxCode: `<%@ Page Title="3-1 測驗考題建立" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="ExamQuestions.aspx.vb" Inherits="ExamQuestions" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-question-diamond"></i> 3-1. 測驗管理 - 測驗考題建立</h3>
            <p class="text-muted mb-0">針對課程建立測驗題目，包含是非題、選擇題題型、解答設定與配分權重。</p>
        </div>
    </div>

    <div class="row g-4">
        <div class="col-lg-5">
            <div class="card shadow-sm border-0 p-3">
                <h5 class="fw-bold text-primary mb-3">新增 / 編輯測驗題目</h5>

                <div class="mb-3">
                    <label class="form-label fw-bold">課程名稱</label>
                    <asp:DropDownList ID="ddlExamCourse" runat="server" CssClass="form-select">
                        <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務</asp:ListItem>
                    </asp:DropDownList>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-bold">考題類型</label>
                    <asp:RadioButtonList ID="rblQuestionType" runat="server" RepeatDirection="Horizontal" CssClass="d-flex gap-4" AutoPostBack="true" OnSelectedIndexChanged="rblQuestionType_SelectedIndexChanged">
                        <asp:ListItem Value="是非" Selected="True"> 是非題</asp:ListItem>
                        <asp:ListItem Value="選擇"> 選擇題</asp:ListItem>
                    </asp:RadioButtonList>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-bold">題目內容</label>
                    <asp:TextBox ID="txtQuestionText" runat="server" TextMode="MultiLine" Rows="3" CssClass="form-control" placeholder="請輸入考題題目敘述..."></asp:TextBox>
                </div>

                <asp:Panel ID="pnlChoices" runat="server" Visible="false" CssClass="mb-3 p-3 bg-light rounded">
                    <label class="form-label fw-bold">選擇題選項 (A, B, C, D)</label>
                    <asp:TextBox ID="txtOptionA" runat="server" CssClass="form-control mb-1" placeholder="選項 A"></asp:TextBox>
                    <asp:TextBox ID="txtOptionB" runat="server" CssClass="form-control mb-1" placeholder="選項 B"></asp:TextBox>
                    <asp:TextBox ID="txtOptionC" runat="server" CssClass="form-control mb-1" placeholder="選項 C"></asp:TextBox>
                    <asp:TextBox ID="txtOptionD" runat="server" CssClass="form-control" placeholder="選項 D"></asp:TextBox>
                </asp:Panel>

                <div class="row g-2 mb-3">
                    <div class="col-md-6">
                        <label class="form-label fw-bold">考題解答</label>
                        <asp:DropDownList ID="ddlCorrectAnswer" runat="server" CssClass="form-select">
                            <asp:ListItem Value="O">O (正確 / 是)</asp:ListItem>
                            <asp:ListItem Value="X">X (錯誤 / 否)</asp:ListItem>
                        </asp:DropDownList>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label fw-bold">配分 (分)</label>
                        <asp:TextBox ID="txtScore" runat="server" TextMode="Number" CssClass="form-control" Text="25"></asp:TextBox>
                    </div>
                </div>

                <asp:Button ID="btnAddQuestion" runat="server" Text="➕ 新增題目至題庫" CssClass="btn btn-primary w-100 py-2" />
            </div>
        </div>

        <div class="col-lg-7">
            <div class="card shadow-sm border-0 p-3">
                <div class="d-flex justify-content-between align-items-center border-bottom pb-2 mb-3">
                    <h5 class="fw-bold text-dark mb-0">已建立之測驗題庫清單</h5>
                    <span class="badge bg-secondary">總計 100 分</span>
                </div>

                <asp:GridView ID="gvQuestions" runat="server" AutoGenerateColumns="False" CssClass="table table-hover align-middle">
                    <Columns>
                        <asp:BoundField DataField="type" HeaderText="題型" ItemStyle-Width="15%" />
                        <asp:BoundField DataField="questionText" HeaderText="題目內容" ItemStyle-Width="55%" />
                        <asp:BoundField DataField="correctAnswer" HeaderText="標準解答" ItemStyle-Width="15%" ItemStyle-CssClass="fw-bold text-success" />
                        <asp:BoundField DataField="score" HeaderText="配分" ItemStyle-Width="15%" />
                    </Columns>
                    <HeaderStyle CssClass="table-light" />
                </asp:GridView>
            </div>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data

Partial Class ExamQuestions
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            BindQuestionsGrid()
        End If
    End Sub

    Protected Sub rblQuestionType_SelectedIndexChanged(ByVal sender As Object, ByVal e As EventArgs)
        If rblQuestionType.SelectedValue = "選擇" Then
            pnlChoices.Visible = True
            ddlCorrectAnswer.Items.Clear()
            ddlCorrectAnswer.Items.Add(New ListItem("A", "A"))
            ddlCorrectAnswer.Items.Add(New ListItem("B", "B"))
            ddlCorrectAnswer.Items.Add(New ListItem("C", "C"))
            ddlCorrectAnswer.Items.Add(New ListItem("D", "D"))
        Else
            pnlChoices.Visible = False
            ddlCorrectAnswer.Items.Clear()
            ddlCorrectAnswer.Items.Add(New ListItem("O (正確)", "O"))
            ddlCorrectAnswer.Items.Add(New ListItem("X (錯誤)", "X"))
        End If
    End Sub

    Private Sub BindQuestionsGrid()
        Dim dt As New DataTable()
        dt.Columns.Add("type")
        dt.Columns.Add("questionText")
        dt.Columns.Add("correctAnswer")
        dt.Columns.Add("score")

        dt.Rows.Add("是非", "在 ASP.NET WebForm 中，ViewState 機制預設會加密傳輸...", "X", "20")
        dt.Rows.Add("選擇", "防範 SQL Injection 隱碼攻擊的最有效且標準的寫法為下列何者？", "B", "25")
        dt.Rows.Add("選擇", "ASP.NET 網頁生命週期中，若要首次載入時初始化資料應使用？", "B", "25")
        dt.Rows.Add("是非", "XSS 跨站腳本攻擊可藉由 HttpUtility.HtmlEncode 有效防堵？", "O", "30")

        gvQuestions.DataSource = dt
        gvQuestions.DataBind()
    End Sub

    Protected Sub btnAddQuestion_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnAddQuestion.Click
        ' 儲存新題目邏輯
        BindQuestionsGrid()
    End Sub
End Class`
  },

  'ExamRoster.aspx': {
    filename: 'ExamRoster.aspx',
    type: 'aspx',
    title: '3-2 測驗管理 - 測驗名單建立 (ExamRoster.aspx)',
    description: '針對課程測驗建立對應的測驗人員名單、成績登記與狀態維護。',
    aspxCode: `<%@ Page Title="3-2 測驗名單建立" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="ExamRoster.aspx.vb" Inherits="ExamRoster" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-people"></i> 3-2. 測驗管理 - 測驗名單建立</h3>
            <p class="text-muted mb-0">針對課程測驗建立對應的測驗人員名單，支援從參訓名單匯入、測驗成績登錄與狀態維護。</p>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-3 mb-4">
        <div class="row g-3 align-items-end">
            <div class="col-md-5">
                <label class="form-label fw-bold">指定測驗課程</label>
                <asp:DropDownList ID="ddlRosterCourse" runat="server" CssClass="form-select" AutoPostBack="true">
                    <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-4">
                <asp:Button ID="btnImportFromAttendance" runat="server" Text="📥 自動匯入參訓名單" CssClass="btn btn-outline-primary w-100" />
            </div>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-3">
        <h5 class="fw-bold text-dark border-bottom pb-2 mb-3">受測人員名單與成績清單</h5>
        <asp:GridView ID="gvExamAttendees" runat="server" AutoGenerateColumns="False" CssClass="table table-hover align-middle">
            <Columns>
                <asp:BoundField DataField="empNo" HeaderText="工號" />
                <asp:BoundField DataField="name" HeaderText="姓名" ItemStyle-Font-Bold="true" />
                <asp:BoundField DataField="department" HeaderText="部門" />
                <asp:BoundField DataField="status" HeaderText="測驗狀態" />
                <asp:BoundField DataField="score" HeaderText="測驗得分" ItemStyle-Font-Bold="true" ItemStyle-CssClass="text-primary" />
                <asp:BoundField DataField="completedAt" HeaderText="完成時間" />
            </Columns>
            <HeaderStyle CssClass="table-light" />
        </asp:GridView>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data

Partial Class ExamRoster
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            BindRosterGrid()
        End If
    End Sub

    Private Sub BindRosterGrid()
        Dim dt As New DataTable()
        dt.Columns.Add("empNo")
        dt.Columns.Add("name")
        dt.Columns.Add("department")
        dt.Columns.Add("status")
        dt.Columns.Add("score")
        dt.Columns.Add("completedAt")

        dt.Rows.Add("A1001", "陳建志", "研發部軟體課", "及格", "95", "2026-09-10 16:30")
        dt.Rows.Add("A1002", "林雅婷", "研發部軟體課", "及格", "85", "2026-09-10 16:35")
        dt.Rows.Add("A1003", "張家豪", "研發部硬體課", "未測驗", "-", "-")
        dt.Rows.Add("A1004", "黃俊傑", "品保部測試課", "及格", "90", "2026-09-10 16:25")
        dt.Rows.Add("A1005", "李佩玲", "研發部軟體課", "及格", "100", "2026-09-10 16:20")

        gvExamAttendees.DataSource = dt
        gvExamAttendees.DataBind()
    End Sub
End Class`
  },

  'ReflectionWrite.aspx': {
    filename: 'ReflectionWrite.aspx',
    type: 'aspx',
    title: '4-1 心得管理 - 心得撰寫 (ReflectionWrite.aspx)',
    description: '針對課程上課結果撰寫心得報告，欄位包含：課程名稱、撰寫人員、撰寫日期、心得內容。',
    aspxCode: `<%@ Page Title="4-1 心得撰寫" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="ReflectionWrite.aspx.vb" Inherits="ReflectionWrite" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-pencil-square"></i> 4-1. 心得管理 - 心得撰寫</h3>
            <p class="text-muted mb-0">針對課程上課結果撰寫心得報告，填寫後將自動進入多級主管線上簽核流程。</p>
        </div>
    </div>

    <asp:Panel ID="pnlMsg" runat="server" Visible="false" CssClass="alert alert-success">
        <asp:Label ID="lblMsg" runat="server"></asp:Label>
    </asp:Panel>

    <div class="card shadow-sm border-0 p-4">
        <h5 class="fw-bold text-primary border-bottom pb-2 mb-3">心得報告基本資料</h5>
        
        <div class="row g-3 mb-3">
            <div class="col-md-6">
                <label class="form-label fw-bold">課程名稱</label>
                <asp:DropDownList ID="ddlCourse" runat="server" CssClass="form-select">
                    <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-3">
                <label class="form-label fw-bold">撰寫人員</label>
                <asp:TextBox ID="txtAuthor" runat="server" CssClass="form-control bg-light" ReadOnly="true" Text="陳建志 (A1001)"></asp:TextBox>
            </div>
            <div class="col-md-3">
                <label class="form-label fw-bold">撰寫日期</label>
                <asp:TextBox ID="txtWriteDate" runat="server" TextMode="Date" CssClass="form-control"></asp:TextBox>
            </div>
        </div>

        <h5 class="fw-bold text-primary border-bottom pb-2 my-3">心得報告詳細內容 (心得內容)</h5>
        
        <div class="mb-3">
            <label class="form-label fw-bold">1. 課程主要核心收穫與重點摘要</label>
            <asp:TextBox ID="txtKeyTakeaways" runat="server" TextMode="MultiLine" Rows="4" CssClass="form-control" placeholder="請詳述本次課程所學之核心觀念與技能..."></asp:TextBox>
        </div>

        <div class="mb-3">
            <label class="form-label fw-bold">2. 對於後續工作之具體應用與導入計畫</label>
            <asp:TextBox ID="txtApplicationPlan" runat="server" TextMode="MultiLine" Rows="4" CssClass="form-control" placeholder="請說明如何將所學技術或知識應用至日常業務或專案改善..."></asp:TextBox>
        </div>

        <div class="mb-4">
            <label class="form-label fw-bold">3. 改善建議或未來開課需求</label>
            <asp:TextBox ID="txtSuggestions" runat="server" TextMode="MultiLine" Rows="3" CssClass="form-control" placeholder="對本課程或未來培訓規劃之建議..."></asp:TextBox>
        </div>

        <div class="p-3 bg-light rounded mb-4">
            <p class="mb-1 text-muted small fw-bold">送出後之簽核流程：</p>
            <p class="mb-0 text-primary small fw-bold">單位主管（課級） → 部門主管（理級） → 人資（欣雯） → 總經理</p>
        </div>

        <div>
            <asp:Button ID="btnSubmitReflection" runat="server" Text="確認送出心得報告 (進入簽核)" CssClass="btn btn-primary px-4 py-2 fw-bold" />
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System

Partial Class ReflectionWrite
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            txtWriteDate.Text = DateTime.Now.ToString("yyyy-MM-dd")
        End If
    End Sub

    Protected Sub btnSubmitReflection_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnSubmitReflection.Click
        ' 儲存心得並發送簽核待辦通知給課級主管
        lblMsg.Text = "心得報告已成功送出！系統已自動派發簽核待辦給單位主管（課級）。"
        pnlMsg.Visible = True
    End Sub
End Class`
  },

  'ReflectionQuery.aspx': {
    filename: 'ReflectionQuery.aspx',
    type: 'aspx',
    title: '4-2 心得管理 - 心得查詢 (ReflectionQuery.aspx)',
    description: '查詢心得報告清單、關鍵字檢索、查閱簽核流程進度與詳細內容。',
    aspxCode: `<%@ Page Title="4-2 心得查詢" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="ReflectionQuery.aspx.vb" Inherits="ReflectionQuery" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-search"></i> 4-2. 心得管理 - 心得查詢</h3>
            <p class="text-muted mb-0">查詢同仁與個人所撰寫之心得報告、當前簽核狀態與主管核准紀錄。</p>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-3 mb-4">
        <div class="row g-3 align-items-end">
            <div class="col-md-4">
                <label class="form-label fw-bold">課程名稱篩選</label>
                <asp:DropDownList ID="ddlFilterCourse" runat="server" CssClass="form-select">
                    <asp:ListItem Value="ALL">-- 全部課程 --</asp:ListItem>
                    <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-3">
                <label class="form-label fw-bold">簽核狀態</label>
                <asp:DropDownList ID="ddlFilterStatus" runat="server" CssClass="form-select">
                    <asp:ListItem Value="ALL">-- 全部狀態 --</asp:ListItem>
                    <asp:ListItem Value="簽核中">簽核中</asp:ListItem>
                    <asp:ListItem Value="已核准">已核准</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-3">
                <label class="form-label fw-bold">關鍵字 (撰寫人/內容)</label>
                <asp:TextBox ID="txtKeyword" runat="server" CssClass="form-control" placeholder="輸入關鍵字..."></asp:TextBox>
            </div>
            <div class="col-md-2">
                <asp:Button ID="btnSearch" runat="server" Text="🔍 查詢" CssClass="btn btn-primary w-100" />
            </div>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-3">
        <h5 class="fw-bold text-dark border-bottom pb-2 mb-3">心得報告查詢結果列表</h5>
        <asp:GridView ID="gvReflections" runat="server" AutoGenerateColumns="False" CssClass="table table-hover align-middle">
            <Columns>
                <asp:BoundField DataField="courseName" HeaderText="課程名稱" ItemStyle-Width="30%" />
                <asp:BoundField DataField="authorName" HeaderText="撰寫人" ItemStyle-Width="15%" ItemStyle-Font-Bold="true" />
                <asp:BoundField DataField="writeDate" HeaderText="撰寫日期" ItemStyle-Width="15%" />
                <asp:BoundField DataField="approvalStatus" HeaderText="簽核狀態" ItemStyle-Width="15%" />
                <asp:BoundField DataField="currentStep" HeaderText="當前關卡" ItemStyle-Width="25%" />
            </Columns>
            <HeaderStyle CssClass="table-light" />
        </asp:GridView>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data

Partial Class ReflectionQuery
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            BindReflectionGrid()
        End If
    End Sub

    Private Sub BindReflectionGrid()
        Dim dt As New DataTable()
        dt.Columns.Add("courseName")
        dt.Columns.Add("authorName")
        dt.Columns.Add("writeDate")
        dt.Columns.Add("approvalStatus")
        dt.Columns.Add("currentStep")

        dt.Rows.Add("ASP.NET 企業級系統架構與資訊安全防護實務", "陳建志 (A1001)", "2026-09-11", "簽核中", "人資（欣雯） 待簽核")
        dt.Rows.Add("ASP.NET 企業級系統架構與資訊安全防護實務", "林雅婷 (A1002)", "2026-09-11", "已核准", "總經理 已核准結案")

        gvReflections.DataSource = dt
        gvReflections.DataBind()
    End Sub
End Class`
  },

  'ApprovalWorkflow.aspx': {
    filename: 'ApprovalWorkflow.aspx',
    type: 'aspx',
    title: '5-1 簽核管理 - 簽核作業 (ApprovalWorkflow.aspx)',
    description: '心得報告撰寫完後需經各級主管簽核，其簽核流程如下：單位主管（課級） → 部門主管（理級） → 人資（欣雯） → 總經理',
    aspxCode: `<%@ Page Title="5-1 簽核作業" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="ApprovalWorkflow.aspx.vb" Inherits="ApprovalWorkflow" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .workflow-step { padding: 12px 18px; border-radius: 8px; border: 1px solid #cbd5e1; background: #fff; text-align: center; }
        .step-active { border-color: #2563eb; background: #eff6ff; font-weight: bold; color: #1e40af; }
        .step-done { border-color: #16a34a; background: #f0fdf4; color: #166534; }
    </style>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-shield-check"></i> 5-1. 簽核管理 - 簽核作業</h3>
            <p class="text-muted mb-0">四級主管線上簽核流程：單位主管（課級） → 部門主管（理級） → 人資（欣雯） → 總經理</p>
        </div>
    </div>

    <!-- 簽核流程圖展示 -->
    <div class="card shadow-sm border-0 p-4 mb-4">
        <h5 class="fw-bold text-primary mb-3">標準簽核流程鏈 (Workflow Chain)</h5>
        <div class="row g-2 align-items-center text-center">
            <div class="col-md-2">
                <div class="workflow-step step-done">
                    <div class="small text-muted">第 1 關</div>
                    <div>單位主管 (課級)</div>
                    <div class="badge bg-success mt-1">✓ 李佩玲 核准</div>
                </div>
            </div>
            <div class="col-md-1 text-muted fs-4">➔</div>
            <div class="col-md-2">
                <div class="workflow-step step-done">
                    <div class="small text-muted">第 2 關</div>
                    <div>部門主管 (理級)</div>
                    <div class="badge bg-success mt-1">✓ 王宗翰 核准</div>
                </div>
            </div>
            <div class="col-md-1 text-muted fs-4">➔</div>
            <div class="col-md-2">
                <div class="workflow-step step-active">
                    <div class="small text-primary">第 3 關 (當前)</div>
                    <div>人資 (欣雯)</div>
                    <div class="badge bg-warning text-dark mt-1">⌛ 待審核中</div>
                </div>
            </div>
            <div class="col-md-1 text-muted fs-4">➔</div>
            <div class="col-md-2">
                <div class="workflow-step">
                    <div class="small text-muted">第 4 關 (決行)</div>
                    <div>總經理</div>
                    <div class="badge bg-secondary mt-1">未到達</div>
                </div>
            </div>
        </div>
    </div>

    <!-- 待簽核案件審查 -->
    <div class="row g-4">
        <div class="col-lg-7">
            <div class="card shadow-sm border-0 p-4">
                <h5 class="fw-bold text-dark border-bottom pb-2 mb-3">心得報告內容審查 (陳建志 A1001)</h5>
                <div class="mb-3">
                    <strong>課程名稱：</strong> ASP.NET 企業級系統架構與資訊安全防護實務
                </div>
                <div class="mb-3">
                    <strong>重點收穫：</strong>
                    <div class="p-3 bg-light rounded mt-1">深入瞭解 OWASP Top 10 防禦，特別是參數化查詢 (SqlParameter) 與 ViewState 加密、Anti-CSRF 防護。</div>
                </div>
                <div class="mb-3">
                    <strong>工作應用計畫：</strong>
                    <div class="p-3 bg-light rounded mt-1">1. 既有系統 SQL Injection 與 XSS 安全修補。<br/>2. 新模組全面導入 Anti-CSRF Token。</div>
                </div>
            </div>
        </div>

        <div class="col-lg-5">
            <div class="card shadow-sm border-0 p-4">
                <h5 class="fw-bold text-primary border-bottom pb-2 mb-3">主管簽核審批作業</h5>
                
                <div class="mb-3">
                    <label class="form-label fw-bold">審批關卡</label>
                    <asp:TextBox ID="txtCurrentLevel" runat="server" CssClass="form-control bg-light" ReadOnly="true" Text="人資（欣雯）"></asp:TextBox>
                </div>

                <div class="mb-3">
                    <label class="form-label fw-bold">簽核審查意見</label>
                    <asp:TextBox ID="txtApproveComment" runat="server" TextMode="MultiLine" Rows="4" CssClass="form-control" placeholder="請輸入核准或退回意見..."></asp:TextBox>
                </div>

                <div class="d-flex gap-2">
                    <asp:Button ID="btnApprove" runat="server" Text="✓ 核准並送下一關" CssClass="btn btn-success flex-grow-1 py-2 fw-bold" />
                    <asp:Button ID="btnReject" runat="server" Text="✗ 退回補正" CssClass="btn btn-outline-danger px-3" />
                </div>
            </div>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System

Partial Class ApprovalWorkflow
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
    End Sub

    Protected Sub btnApprove_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnApprove.Click
        ' 簽核核准並前進至第 4 關 (總經理)
        ClientScript.RegisterStartupScript(Me.GetType(), "alert", "alert('人資（欣雯）已核准！系統已將案件呈送至「總經理」決行。');", True)
    End Sub

    Protected Sub btnReject_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnReject.Click
        ClientScript.RegisterStartupScript(Me.GetType(), "alert", "alert('案件已退回給原填寫人補正。');", True)
    End Sub
End Class`
  },

  'SatisfactionSurvey.aspx': {
    filename: 'SatisfactionSurvey.aspx',
    type: 'aspx',
    title: '6-1 滿意度調查 - 滿意度調查 (SatisfactionSurvey.aspx)',
    description: '人員參加完課程後填寫 6 項 1~5 分評估問卷：課程內容符合需求、講師授課表達、教材實用性、時間安排、對工作幫助、整體滿意度。',
    aspxCode: `<%@ Page Title="6-1 滿意度調查" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="SatisfactionSurvey.aspx.vb" Inherits="SatisfactionSurvey" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .rating-table td { padding: 12px 8px; vertical-align: middle; }
    </style>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-star"></i> 6-1. 滿意度調查 - 滿意度調查</h3>
            <p class="text-muted mb-0">人員參加完課程後需填寫滿意度調查，針對 6 大指標進行 1～5 分評估。</p>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-4">
        <h5 class="fw-bold text-primary border-bottom pb-2 mb-3">問卷基本資料</h5>
        <div class="row g-3 mb-4">
            <div class="col-md-6">
                <label class="form-label fw-bold">調查課程</label>
                <asp:DropDownList ID="ddlSurveyCourse" runat="server" CssClass="form-select">
                    <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-3">
                <label class="form-label fw-bold">填寫同仁</label>
                <asp:TextBox ID="txtSurveyEmp" runat="server" CssClass="form-control bg-light" ReadOnly="true" Text="陳建志 (A1001)"></asp:TextBox>
            </div>
        </div>

        <h5 class="fw-bold text-primary border-bottom pb-2 mb-3">評估項目 (1~5 分評分方式，1分:非常不滿意，5分:非常滿意)</h5>
        
        <table class="table table-bordered table-hover rating-table text-center align-middle">
            <thead class="table-light">
                <tr>
                    <th class="text-start" style="width: 45%;">評估項目</th>
                    <th style="width: 11%;">1分 (非常不滿意)</th>
                    <th style="width: 11%;">2分 (不滿意)</th>
                    <th style="width: 11%;">3分 (普通)</th>
                    <th style="width: 11%;">4分 (滿意)</th>
                    <th style="width: 11%;">5分 (非常滿意)</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td class="text-start fw-bold">1. 課程內容符合需求程度</td>
                    <td colspan="5">
                        <asp:RadioButtonList ID="rblQ1" runat="server" RepeatDirection="Horizontal" CssClass="w-100 d-flex justify-content-around">
                            <asp:ListItem Value="1">1</asp:ListItem>
                            <asp:ListItem Value="2">2</asp:ListItem>
                            <asp:ListItem Value="3">3</asp:ListItem>
                            <asp:ListItem Value="4">4</asp:ListItem>
                            <asp:ListItem Value="5" Selected="True">5</asp:ListItem>
                        </asp:RadioButtonList>
                    </td>
                </tr>
                <tr>
                    <td class="text-start fw-bold">2. 講師授課方式及表達能力</td>
                    <td colspan="5">
                        <asp:RadioButtonList ID="rblQ2" runat="server" RepeatDirection="Horizontal" CssClass="w-100 d-flex justify-content-around">
                            <asp:ListItem Value="1">1</asp:ListItem>
                            <asp:ListItem Value="2">2</asp:ListItem>
                            <asp:ListItem Value="3">3</asp:ListItem>
                            <asp:ListItem Value="4">4</asp:ListItem>
                            <asp:ListItem Value="5" Selected="True">5</asp:ListItem>
                        </asp:RadioButtonList>
                    </td>
                </tr>
                <tr>
                    <td class="text-start fw-bold">3. 教材內容與實用性</td>
                    <td colspan="5">
                        <asp:RadioButtonList ID="rblQ3" runat="server" RepeatDirection="Horizontal" CssClass="w-100 d-flex justify-content-around">
                            <asp:ListItem Value="1">1</asp:ListItem>
                            <asp:ListItem Value="2">2</asp:ListItem>
                            <asp:ListItem Value="3">3</asp:ListItem>
                            <asp:ListItem Value="4">4</asp:ListItem>
                            <asp:ListItem Value="5" Selected="True">5</asp:ListItem>
                        </asp:RadioButtonList>
                    </td>
                </tr>
                <tr>
                    <td class="text-start fw-bold">4. 課程時間安排適當性</td>
                    <td colspan="5">
                        <asp:RadioButtonList ID="rblQ4" runat="server" RepeatDirection="Horizontal" CssClass="w-100 d-flex justify-content-around">
                            <asp:ListItem Value="1">1</asp:ListItem>
                            <asp:ListItem Value="2">2</asp:ListItem>
                            <asp:ListItem Value="3">3</asp:ListItem>
                            <asp:ListItem Value="4" Selected="True">4</asp:ListItem>
                            <asp:ListItem Value="5">5</asp:ListItem>
                        </asp:RadioButtonList>
                    </td>
                </tr>
                <tr>
                    <td class="text-start fw-bold">5. 課程對工作上的幫助程度</td>
                    <td colspan="5">
                        <asp:RadioButtonList ID="rblQ5" runat="server" RepeatDirection="Horizontal" CssClass="w-100 d-flex justify-content-around">
                            <asp:ListItem Value="1">1</asp:ListItem>
                            <asp:ListItem Value="2">2</asp:ListItem>
                            <asp:ListItem Value="3">3</asp:ListItem>
                            <asp:ListItem Value="4">4</asp:ListItem>
                            <asp:ListItem Value="5" Selected="True">5</asp:ListItem>
                        </asp:RadioButtonList>
                    </td>
                </tr>
                <tr>
                    <td class="text-start fw-bold text-primary">6. 整體滿意度</td>
                    <td colspan="5">
                        <asp:RadioButtonList ID="rblQ6" runat="server" RepeatDirection="Horizontal" CssClass="w-100 d-flex justify-content-around">
                            <asp:ListItem Value="1">1</asp:ListItem>
                            <asp:ListItem Value="2">2</asp:ListItem>
                            <asp:ListItem Value="3">3</asp:ListItem>
                            <asp:ListItem Value="4">4</asp:ListItem>
                            <asp:ListItem Value="5" Selected="True">5</asp:ListItem>
                        </asp:RadioButtonList>
                    </td>
                </tr>
            </tbody>
        </table>

        <div class="my-3">
            <label class="form-label fw-bold">其他寶貴意見或建議</label>
            <asp:TextBox ID="txtComments" runat="server" TextMode="MultiLine" Rows="3" CssClass="form-control" placeholder="請留下您對本次課程的寶貴回饋..."></asp:TextBox>
        </div>

        <asp:Button ID="btnSubmitSurvey" runat="server" Text="提交滿意度調查問卷" CssClass="btn btn-primary px-4 py-2 fw-bold" />
    </div>
</asp:Content>`,
    vbCode: `Imports System

Partial Class SatisfactionSurvey
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
    End Sub

    Protected Sub btnSubmitSurvey_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnSubmitSurvey.Click
        ' 儲存 6 項滿意度分數至 SurveyResponse 資料庫表
        ClientScript.RegisterStartupScript(Me.GetType(), "alert", "alert('感謝您的回饋！滿意度問卷已成功提交。');", True)
    End Sub
End Class`
  },

  'SatisfactionReport.aspx': {
    filename: 'SatisfactionReport.aspx',
    type: 'aspx',
    title: '7-1 報表管理 - 課程滿意度 (SatisfactionReport.aspx)',
    description: '顯示出課程滿意度調查後整體統計結果，包含各指標平均得分、填答率與分佈長條圖。',
    aspxCode: `<%@ Page Title="7-1 課程滿意度報表" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="SatisfactionReport.aspx.vb" Inherits="SatisfactionReport" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-graph-up-arrow"></i> 7-1. 報表管理 - 課程滿意度統計報表</h3>
            <p class="text-muted mb-0">顯示出課程滿意度調查後整體統計結果，包含 6 大指標平均分數與分佈分析。</p>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-3 mb-4">
        <div class="row g-3 align-items-end">
            <div class="col-md-6">
                <label class="form-label fw-bold">選擇統計課程</label>
                <asp:DropDownList ID="ddlReportCourse" runat="server" CssClass="form-select" AutoPostBack="true">
                    <asp:ListItem Value="CRS2026-001">ASP.NET 企業級系統架構與資訊安全防護實務 (2026-09-10)</asp:ListItem>
                </asp:DropDownList>
            </div>
            <div class="col-md-3">
                <div class="p-2 bg-light rounded text-center">
                    <span class="text-muted small">問卷回收數：</span>
                    <strong class="text-primary fs-5">4 份 (回收率 100%)</strong>
                </div>
            </div>
            <div class="col-md-3">
                <div class="p-2 bg-light rounded text-center">
                    <span class="text-muted small">總體平均得分：</span>
                    <strong class="text-success fs-5">4.88 / 5.0 分</strong>
                </div>
            </div>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-4 mb-4">
        <h5 class="fw-bold text-dark border-bottom pb-2 mb-3">6 大指標滿意度統計分析表</h5>
        <asp:GridView ID="gvStatsSummary" runat="server" AutoGenerateColumns="False" CssClass="table table-bordered align-middle text-center">
            <Columns>
                <asp:BoundField DataField="itemName" HeaderText="評估項目" ItemStyle-CssClass="text-start fw-bold" ItemStyle-Width="40%" />
                <asp:BoundField DataField="avgScore" HeaderText="平均得分 (滿分5分)" ItemStyle-CssClass="fw-bold text-primary fs-5" ItemStyle-Width="20%" />
                <asp:BoundField DataField="satisfactionRate" HeaderText="滿意度百分比" ItemStyle-CssClass="fw-bold text-success" ItemStyle-Width="20%" />
                <asp:BoundField DataField="grade" HeaderText="評級" ItemStyle-Width="20%" />
            </Columns>
            <HeaderStyle CssClass="table-light" />
        </asp:GridView>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.Data

Partial Class SatisfactionReport
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            BindStatsGrid()
        End If
    End Sub

    Private Sub BindStatsGrid()
        Dim dt As New DataTable()
        dt.Columns.Add("itemName")
        dt.Columns.Add("avgScore")
        dt.Columns.Add("satisfactionRate")
        dt.Columns.Add("grade")

        dt.Rows.Add("1. 課程內容符合需求程度", "4.75", "95.0%", "優等")
        dt.Rows.Add("2. 講師授課方式及表達能力", "4.75", "95.0%", "優等")
        dt.Rows.Add("3. 教材內容與實用性", "4.75", "95.0%", "優等")
        dt.Rows.Add("4. 課程時間安排適當性", "4.50", "90.0%", "優等")
        dt.Rows.Add("5. 課程對工作上的幫助程度", "4.75", "95.0%", "優等")
        dt.Rows.Add("6. 整體滿意度", "5.00", "100.0%", "極優")

        gvStatsSummary.DataSource = dt
        gvStatsSummary.DataBind()
    End Sub
End Class`
  },

  'PdfExport.aspx': {
    filename: 'PdfExport.aspx',
    type: 'aspx',
    title: '7-2 報表管理 - PDF 文件產出 (PdfExport.aspx)',
    description: '簽核完成後，系統需可產出 PDF 文件。整合課程資訊、出席簽到、測驗成績、心得報告與主管四級簽核印章軌跡。',
    aspxCode: `<%@ Page Title="7-2 PDF文件產出" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="PdfExport.aspx.vb" Inherits="PdfExport" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
    <style>
        .official-doc { border: 2px solid #000; padding: 30px; background: #fff; font-family: "DFKai-SB", "BiauKai", "標楷體", serif; }
        .doc-stamp { width: 100px; height: 100px; border: 2px solid #dc2626; color: #dc2626; border-radius: 50%; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 13px; font-weight: bold; margin: 0 auto; }
    </style>
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-file-earmark-pdf"></i> 7-2. 報表管理 - PDF 文件產出</h3>
            <p class="text-muted mb-0">簽核完成後，系統需可產出 PDF 文件（含課程結案報告、簽到記錄、測驗成績、心得報告與主管四級核章軌跡）。</p>
        </div>
        <asp:Button ID="btnDownloadPdf" runat="server" Text="📥 下載結案 PDF 文件" CssClass="btn btn-danger px-4 py-2 fw-bold" />
    </div>

    <!-- PDF 公文結案表預覽區 -->
    <div class="official-doc shadow-sm">
        <div class="text-center mb-4 border-bottom pb-3">
            <h2 class="fw-bold mb-1">○○企業股份有限公司 教育訓練結案報告表</h2>
            <div class="text-muted">文件編號：EDU-RPT-2026-0910 | 密等：普通 | 保存年限：5年</div>
        </div>

        <table class="table table-bordered border-dark align-middle">
            <tr>
                <th style="width:15%; background:#f8fafc;">課程名稱</th>
                <td style="width:35%;">ASP.NET 企業級系統架構與資訊安全防護實務</td>
                <th style="width:15%; background:#f8fafc;">開課編號</th>
                <td style="width:35%;">CRS2026-001</td>
            </tr>
            <tr>
                <th style="background:#f8fafc;">上課日期</th>
                <td>2026-09-10 (09:00 ~ 16:00)</td>
                <th style="background:#f8fafc;">上課地點</th>
                <td>企業總部 7F 第一多功能階梯教室</td>
            </tr>
            <tr>
                <th style="background:#f8fafc;">授課方式</th>
                <td>內訓 (專業技術 / 資訊安全)</td>
                <th style="background:#f8fafc;">出席狀況</th>
                <td>應到 6 人 / 實到 4 人 (出席率 66.7%)</td>
            </tr>
            <tr>
                <th style="background:#f8fafc;">受訓同仁心得</th>
                <td colspan="3">
                    <strong>陳建志 (A1001)：</strong>深入瞭解 OWASP Top 10 與 ASP.NET WebForm 防護策略，針對 SQL Injection全面改採參數化查詢，並建立 CSRF 防護。<br/>
                    <strong>林雅婷 (A1002)：</strong>落實上傳檔案副檔名白名單與 Session 安全管理。
                </td>
            </tr>
        </table>

        <!-- 四級主管簽核印鑑軌跡 -->
        <h5 class="fw-bold mt-4 mb-3">各級主管簽核核決印章 (簽核流程已全數完成)</h5>
        <div class="row g-3 text-center">
            <div class="col-3">
                <div class="border border-dark p-2 rounded">
                    <div class="small fw-bold mb-2">單位主管 (課級)</div>
                    <div class="doc-stamp">李佩玲<br/>課長<br/>2026-09-12</div>
                </div>
            </div>
            <div class="col-3">
                <div class="border border-dark p-2 rounded">
                    <div class="small fw-bold mb-2">部門主管 (理級)</div>
                    <div class="doc-stamp">王宗翰<br/>經理<br/>2026-09-12</div>
                </div>
            </div>
            <div class="col-3">
                <div class="border border-dark p-2 rounded">
                    <div class="small fw-bold mb-2">人資 (欣雯)</div>
                    <div class="doc-stamp">張欣雯<br/>主任<br/>2026-09-13</div>
                </div>
            </div>
            <div class="col-3">
                <div class="border border-dark p-2 rounded">
                    <div class="small fw-bold mb-2">總經理 (決行)</div>
                    <div class="doc-stamp">郭正雄<br/>總經理<br/>2026-09-14</div>
                </div>
            </div>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System
Imports System.IO

Partial Class PdfExport
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
    End Sub

    Protected Sub btnDownloadPdf_Click(ByVal sender As Object, ByVal e As EventArgs) Handles btnDownloadPdf.Click
        ' 產出 PDF 二進位資料流並輸出至前端下載
        ' Response.ContentType = "application/pdf"
        ' Response.AddHeader("content-disposition", "attachment;filename=Training_Report_CRS2026-001.pdf")
        ClientScript.RegisterStartupScript(Me.GetType(), "print", "window.print();", True)
    End Sub
End Class`
  },

  'PermissionManage.aspx': {
    filename: 'PermissionManage.aspx',
    type: 'aspx',
    title: '8-1 系統管理 - 權限管理 (PermissionManage.aspx)',
    description: '系統管理權限設定，針對各角色(一般學員、課級主管、理級主管、人資欣雯、總經理、系統管理員)分配選單功能權限。',
    aspxCode: `<%@ Page Title="8-1 權限管理" Language="VB" MasterPageFile="~/Site.Master" AutoEventWireup="false" CodeFile="PermissionManage.aspx.vb" Inherits="PermissionManage" %>

<asp:Content ID="Content1" ContentPlaceHolderID="head" runat="server">
</asp:Content>

<asp:Content ID="Content2" ContentPlaceHolderID="MainContent" runat="server">
    <div class="d-flex justify-content-between align-items-center mb-4">
        <div>
            <h3 class="fw-bold text-dark"><i class="bi bi-person-lock"></i> 8-1. 系統管理 - 權限管理</h3>
            <p class="text-muted mb-0">設定各層級角色之選單功能存取權限矩陣與人員角色指派。</p>
        </div>
    </div>

    <div class="card shadow-sm border-0 p-4">
        <h5 class="fw-bold text-primary border-bottom pb-2 mb-3">角色選單權限矩陣 (Role-Permission Matrix)</h5>
        
        <div class="table-responsive">
            <table class="table table-bordered table-hover align-middle text-center">
                <thead class="table-light">
                    <tr>
                        <th class="text-start">選單模組 / 功能頁面</th>
                        <th>一般學員</th>
                        <th>單位主管(課級)</th>
                        <th>部門主管(理級)</th>
                        <th>人資(欣雯)</th>
                        <th>總經理</th>
                        <th>系統管理員</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td class="text-start fw-bold">1-1 課程建立</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">1-2 課程通知</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">2-1 上課簽到</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">2-2 簽到結果統計</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">3-1 測驗考題建立</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">3-2 測驗名單建立</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">4-1 心得撰寫</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">4-2 心得查詢</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">5-1 簽核作業</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">6-1 滿意度調查</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">7-1 課程滿意度報表</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">7-2 PDF 文件產出</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                    <tr>
                        <td class="text-start fw-bold">8-1 權限管理</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                        <td><span class="text-success fw-bold">✓</span></td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</asp:Content>`,
    vbCode: `Imports System

Partial Class PermissionManage
    Inherits Page

    Protected Sub Page_Load(ByVal sender As Object, ByVal e As EventArgs) Handles Me.Load
    End Sub
End Class`
  },

  'Web.config': {
    filename: 'Web.config',
    type: 'config',
    title: 'Web.config (ASP.NET 伺服器組態檔)',
    description: '標準 ASP.NET WebForm 組態檔，包含身分驗證、連線字串與 Compilation 設定',
    aspxCode: `<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <connectionStrings>
    <add name="EduTrainingDB" connectionString="Data Source=localhost;Initial Catalog=EduTrainingDB;Integrated Security=True" providerName="System.Data.SqlClient" />
  </connectionStrings>
  <system.web>
    <compilation debug="true" targetFramework="4.8" defaultLanguage="VB" />
    <httpRuntime targetFramework="4.8" maxRequestLength="10240" executionTimeout="300" />
    <pages controlRenderingCompatibilityVersion="4.0" masterPageFile="~/Site.Master">
      <controls>
        <add tagPrefix="asp" namespace="System.Web.UI" assembly="System.Web.Extensions" />
      </controls>
    </pages>
    <authentication mode="Forms">
      <forms loginUrl="~/Account/Login.aspx" timeout="2880" />
    </authentication>
    <customErrors mode="RemoteOnly" defaultRedirect="~/Error.aspx" />
  </system.web>
</configuration>`,
    vbCode: ``
  }
};
