(function () {
  const MOBILE_SIDEBAR_KEY = "alhgzUser";
  const sidebar = document.getElementById("mobileSidebar");
  const overlay = document.getElementById("sidebarOverlay");
  const openSidebar = document.getElementById("openSidebar");
  const closeSidebar = document.getElementById("closeSidebar");
  const loginLink = document.getElementById("loginLink");
  const guestMenu = document.getElementById("guestMenu");
  const memberMenu = document.getElementById("memberMenu");
  const memberName = document.getElementById("memberName");
  const memberPhone = document.getElementById("memberPhone");
  const memberAvatar = document.getElementById("memberAvatar");
  const logoutBtn = document.getElementById("logoutBtn");
  const searchForm = document.getElementById("searchForm");
  const toast = document.getElementById("toast");
  const darkModeToggle = document.getElementById("darkModeToggle");

  const notify = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2200);
  };

  const toggleSidebar = (shouldOpen) => {
    if (!sidebar || !overlay) return;
    sidebar.classList.toggle("open", shouldOpen);
    overlay.classList.toggle("show", shouldOpen);
    sidebar.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
  };

  const updateMenuByAuth = () => {
    const raw = localStorage.getItem(MOBILE_SIDEBAR_KEY);
    let user = null;
    try {
      user = raw ? JSON.parse(raw) : null;
    } catch (_error) {
      localStorage.removeItem(MOBILE_SIDEBAR_KEY);
    }

    if (user && user.phone) {
      guestMenu?.classList.add("hidden");
      memberMenu?.classList.remove("hidden");
      if (memberName) memberName.textContent = user.name || "عضو الحجز السريع";
      if (memberPhone) memberPhone.textContent = user.phone;
      if (memberAvatar) {
        const initials = encodeURIComponent((user.name || "AH").split(" ").slice(0, 2).join(" "));
        memberAvatar.src = `https://ui-avatars.com/api/?name=${initials}&background=6B2D5C&color=fff`;
      }
      if (loginLink) {
        loginLink.textContent = "حسابي";
        loginLink.href = "#";
        loginLink.addEventListener("click", (e) => {
          e.preventDefault();
          toggleSidebar(true);
        });
      }
    } else {
      guestMenu?.classList.remove("hidden");
      memberMenu?.classList.add("hidden");
    }
  };

  openSidebar?.addEventListener("click", () => toggleSidebar(true));
  closeSidebar?.addEventListener("click", () => toggleSidebar(false));
  overlay?.addEventListener("click", () => toggleSidebar(false));

  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem(MOBILE_SIDEBAR_KEY);
    notify("تم تسجيل الخروج بنجاح");
    setTimeout(() => window.location.reload(), 500);
  });

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    notify("تم تنفيذ البحث بنجاح (عرض تجريبي)");
  });

  darkModeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("force-dark");
    document.documentElement.classList.toggle("force-dark");
    notify("تم تبديل المظهر");
  });

  updateMenuByAuth();
})();
