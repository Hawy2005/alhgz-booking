// ====== إدارة القائمة والـ Sidebar ======
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeSidebar = document.getElementById('closeSidebar');

// فتح/إغلاق القائمة
if (menuToggle) {
    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (closeSidebar) {
    closeSidebar.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// إغلاق القائمة عند النقر على overlay
overlay.addEventListener('click', (e) => {
    if (e.target === overlay && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// ====== التحقق من حالة تسجيل الدخول ======
const btnLogin = document.getElementById('btnLogin');

function checkUserLogin() {
    const user = localStorage.getItem('user');
    if (user) {
        // العضو مسجل دخول
        const userData = JSON.parse(user);
        updateUserMenu(userData);
        btnLogin.style.display = 'none';
    } else {
        // العضو غير مسجل
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    }
}

function updateUserMenu(userData) {
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const userPhone = document.getElementById('userPhone');
    
    if (userMenu && userName && userPhone) {
        userName.textContent = userData.name || 'عضو';
        userPhone.textContent = userData.phone || '';
        btnLogin.replaceWith(createUserMenuButton());
    }
}

function createUserMenuButton() {
    const btn = document.createElement('button');
    btn.className = 'btn-login';
    btn.id = 'btnUserMenu';
    btn.innerHTML = '<i class="fas fa-user"></i>';
    btn.addEventListener('click', () => {
        const userMenu = document.getElementById('userMenu');
        userMenu.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    return btn;
}

// إغلاق قائمة العضو
const closeUserMenu = document.getElementById('closeUserMenu');
if (closeUserMenu) {
    closeUserMenu.addEventListener('click', () => {
        document.getElementById('userMenu').classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// تسجيل الخروج
const btnLogout = document.getElementById('btnLogout');
if (btnLogout) {
    btnLogout.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('user');
        location.reload();
    });
}

// التحقق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', checkUserLogin);

// ====== أزرار الخدمات ======
const serviceButtons = document.querySelectorAll('.btn-service');
serviceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        alert('سيتم توجيهك لصفحة الحجز قريباً');
    });
});

// ====== محرك البحث ======
const searchButton = document.querySelector('.btn-search');
if (searchButton) {
    searchButton.addEventListener('click', () => {
        const location = document.querySelector('.search-input').value;
        if (location.trim()) {
            alert(`البحث عن خدمات في: ${location}`);
        } else {
            alert('الرجاء إدخال موقع البحث');
        }
    });
}

// ====== Smooth Scrolling ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
