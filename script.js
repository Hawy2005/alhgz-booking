// ====== إدارة القائمة والـ Sidebar ======
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const closeSidebar = document.getElementById('closeSidebar');
const btnLogin = document.getElementById('btnLogin');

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

// ====== إدارة نافذة تسجيل الدخول Modal ======
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.classList.remove('active');
    }
    overlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// فتح Modal عند النقر على زر تسجيل الدخول
if (btnLogin) {
    btnLogin.addEventListener('click', openLoginModal);
}

// إغلاق Modal
const closeModal = document.getElementById('closeModal');
if (closeModal) {
    closeModal.addEventListener('click', closeLoginModal);
}

// إغلاق Modal عند النقر على overlay
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        const modal = document.getElementById('loginModal');
        if (modal && modal.classList.contains('active')) {
            closeLoginModal();
        }
    }
});

// ====== متغيرات تسجيل الدخول ======
let currentPhone = '';
let generatedOTP = '';

// ====== نموذج تسجيل الدخول ======
document.addEventListener('DOMContentLoaded', () => {
    const phoneForm = document.getElementById('phoneForm');
    const phoneInput = document.getElementById('phoneInput');
    const otpForm = document.getElementById('otpForm');
    const otpInputs = document.querySelectorAll('.otp-input');

    if (phoneForm) {
        phoneForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const phone = phoneInput.value.trim();
            
            if (!phone || phone.length !== 9 || !/^5/.test(phone)) {
                alert('رقم جوال غير صحيح - يجب أن يبدأ بـ 5 و يكون 9 أرقام');
                return;
            }

            currentPhone = '+966' + phone;
            generatedOTP = String(Math.floor(100000 + Math.random() * 900000));
            console.log('🔐 الرمز المولد:', generatedOTP);
            
            document.getElementById('step1').classList.add('hidden');
            document.getElementById('step3').classList.remove('hidden');
            if (otpInputs[0]) otpInputs[0].focus();
        });
    }

    // معالجة الأرقام في OTP
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            if (e.target.value.length > 1) {
                e.target.value = e.target.value.slice(0, 1);
            }
            if (e.target.value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }
        });

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Backspace' && !e.target.value && index > 0) {
                otpInputs[index - 1].focus();
            }
        });

        // السماح فقط بالأرقام
        input.addEventListener('keypress', (e) => {
            if (!/[0-9]/.test(e.key)) {
                e.preventDefault();
            }
        });
    });

    if (otpForm) {
        otpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const otp = Array.from(otpInputs).map(input => input.value).join('');
            
            if (otp.length !== 6) {
                alert('الرجاء إدخال جميع الأرقام');
                return;
            }

            if (otp === generatedOTP) {
                const userData = {
                    phone: currentPhone,
                    name: 'أحمد محمد',
                    loginTime: new Date().toISOString()
                };
                localStorage.setItem('user', JSON.stringify(userData));
                alert('✅ تم تسجيل الدخول بنجاح!');
                closeLoginModal();
                location.reload();
            } else {
                alert('❌ رمز التحقق غير صحيح');
                // مسح الحقول
                otpInputs.forEach(input => input.value = '');
                otpInputs[0].focus();
            }
        });
    }

    checkUserLogin();
});

// ====== التحقق من حالة تسجيل الدخول ======
function checkUserLogin() {
    const user = localStorage.getItem('user');
    if (user) {
        const userData = JSON.parse(user);
        updateUserMenu(userData);
        if (btnLogin) btnLogin.style.display = 'none';
    }
}

function updateUserMenu(userData) {
    const userMenu = document.getElementById('userMenu');
    const userName = document.getElementById('userName');
    const userPhone = document.getElementById('userPhone');
    
    if (userMenu && userName && userPhone) {
        userName.textContent = userData.name || 'عضو';
        userPhone.textContent = userData.phone || '';
        if (btnLogin && btnLogin.parentNode) {
            btnLogin.replaceWith(createUserMenuButton());
        }
    }
}

function createUserMenuButton() {
    const btn = document.createElement('button');
    btn.className = 'btn-login';
    btn.id = 'btnUserMenu';
    btn.innerHTML = '<i class="fas fa-user"></i>';
    btn.addEventListener('click', () => {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
    return btn;
}

// إغلاق قائمة العضو
const closeUserMenu = document.getElementById('closeUserMenu');
if (closeUserMenu) {
    closeUserMenu.addEventListener('click', () => {
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.classList.remove('active');
        }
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
