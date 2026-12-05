
import { useState } from "react";

// ===== Components =====
import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar/Topbar";
import DashboardPage from "./components/DashboardPage/DashboardPage";
import Messages from "./components/Messages/Messages";
import Properties from "./components/Properties/Properties";
import QuickActionModal from "./components/QuickActionModal/QuickActionModal";
import SuccessModal from "./components/SuccessModal/SuccessModal";

// ===== Hooks & Utils =====
import useDarkMode from "./Components/useDarkMode/useDarkMode";
import { showPageLoader } from "./Components/PageLoader";

// ===== Styles =====
import "./App.scss";

function App() {
  // ===== State =====
  // حالة فتح وقفل الـ Sidebar
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // الصفحة الحالية (dashboard / messages / properties)
  const [currentPage, setCurrentPage] = useState("dashboard");

  // المودال المفتوح حالياً (property / about / contactInfo)
  const [activeModal, setActiveModal] = useState(null);

  // العقار اللي بيتعدل (لو فاضي يبقى إضافة جديدة)
  const [editingProperty, setEditingProperty] = useState(null);

  // بيانات رسالة النجاح بعد حفظ أي فورم
  const [success, setSuccess] = useState(null);

  // ===== Dark Mode =====
  // بيجيب حالة الدارك مود ودالة التبديل من الـ Hook
  const { darkMode, toggleDarkMode } = useDarkMode();

  // ===== Sidebar Functions =====
  // فتح الـ Sidebar
  function openSidebar() {
    setSidebarOpen(true);
  }

  // قفل الـ Sidebar
  function closeSidebar() {
    setSidebarOpen(false);
  }

  // ===== Navigation =====
  // التنقل بين الصفحات مع الـ Page Loader
  function navigateTo(page) {
    if (page === currentPage) {
      closeSidebar();
      return;
    }

    closeSidebar();
    showPageLoader(() => {
      setCurrentPage(page);
    });
  }

  // ===== Modal Functions =====
  // فتح مودال معين
  function openModal(modal) {
    if (modal === "property") {
      setEditingProperty(null);
    }
    setActiveModal(modal);
    closeSidebar();
  }

  // قفل المودال ومسح بيانات التعديل
  function closeModal() {
    setActiveModal(null);
    setEditingProperty(null);
  }

  // ===== Form Success =====
  // لما أي فورم ينجح في الحفظ
  function handleFormSuccess(form, kind = "saved") {
    setActiveModal(null);
    setEditingProperty(null);
    setSuccess({ form, kind });
  }

  // قفل رسالة النجاح
  function handleSuccessDone() {
    setSuccess(null);
  }

  // ===== Property Edit =====
  // فتح مودال التعديل لعقار معين
  function handleEditProperty(property) {
    setEditingProperty(property);
    setActiveModal("property");
  }

  // ===== Website =====
  // فتح الموقع في تاب جديدة مع الـ Page Loader
  function openWebsite() {
    showPageLoader(() => {
      window.open("https://mina121210.github.io/Business-Website/", "_blank");
    });
  }

  // ===== Render =====
  return (
    <div className="dashboard">
      {/* عناصر الـ Page Loader */}
      <div id="pageLoader"></div>
      <div id="pageLoaderOverlay"></div>

       {/* الـ Sidebar الجانبي */}
        <Sidebar isOpen={sidebarOpen}
          closeSidebar={closeSidebar}
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenModal={openModal}
        />

      <div className="dashboard-main">
        {/* الـ Topbar العلوي */}
        <Topbar
          onMenuClick={openSidebar}
          darkMode={darkMode}
          onToggleTheme={toggleDarkMode}
          onMessagesClick={() => navigateTo("messages")}
        />

        {/* محتوى الصفحة حسب الصفحة الحالية */}
        <main className="dashboard-content">
          {currentPage === "messages" ? (
            <Messages />
          ) : currentPage === "properties" ? (
            <Properties onEdit={handleEditProperty} />
          ) : (
            <DashboardPage
              onAddProperty={() => openModal("property")}
              onViewContacts={() => navigateTo("messages")}
              onEditAbout={() => openModal("about")}
              onUpdateContact={() => openModal("contactInfo")}
              onOpenWebsite={openWebsite}
              onViewAllProperties={() => navigateTo("properties")}
            />
          )}
        </main>
      </div>

      {/* مودال الفورمز (Add Property / About / Contact) */}
      <QuickActionModal
        activeModal={activeModal}
        editingProperty={editingProperty}
        onClose={closeModal}
        onFormSuccess={handleFormSuccess}
      />

      {/* مودال رسالة النجاح */}
      <SuccessModal success={success} onDone={handleSuccessDone} />
    </div>
  );
}

export default App;