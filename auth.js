// ====== نظام المصادقة والتسجيل ====== 
const phoneForm = document.getElementById('phoneForm');
const otpForm = document.getElementById('otpForm');
const phoneInput = document.getElementById('phoneInput');
const btnContinue = document.getElementById('btnContinue');
const btnVerify = document.getElementById('btnVerify');
const btnResend = document.getElementById('btnResend');
const alert_box = document.getElementById('alert');
const alertMessage = document.getElementById('alertMessage');

// المراحل
const step1 = document.getElementById('step1');
const step2 = document.getElementById('step2');
const step3 = document.getElementById('step3');
const step4 = document.getElementById('step4');

// متغيرات عامة
let currentPhone = '';
let generatedOTP = '';
let timerInterval = null;

// ====== الخطوة 1: إدخال رقم الجوال ======
phoneForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const phone = phoneInput.value.trim();
    
    // التحقق من صحة الرقم
    if (!phone) {
        showAlert('الرجاء إدخال رقم الجوال');
        return;
    }
    
    if (phone.length !== 9) {
        showAlert('رقم الجوال يجب أن يكون 9 أرقام');
        return;
    }
    
    if (!/^5/.test(phone)) {
        showAlert('رقم الجوال يجب أن يبدأ بـ 5');
        return;
    }
    
    // حفظ الرقم
    currentPhone = '+966' + phone;
    
    // الذهاب للخطوة 2
    goToStep(2);
    
    // محاكاة إرسال الرمز
    simulateSendOTP();
});

// ====== محاكاة إرسال رمز التحقق ======
function simulateSendOTP() {
    setTimeout(() => {
        // توليد رمز عشوائي
        generatedOTP = String(Math.floor(100000 + Math.random() * 900000));
        console.log('الرمز المولد:', generatedOTP); // للاختبار
        
        // عرض الرمز في Console (للاختبار فقط)
        console.log('%c⚠️ رمز التحقق للاختبار: ' + generatedOTP, 'color: red; font-size: 14px; font-weight: bold;');
        
        // الانتقال للخطوة 3
        goToStep(3);
        startTimer();
    }, 3000);
}

// ====== الخطوة 3: إدخال رمز التحقق ======
const otpInputs = document.querySelectorAll('.otp-input');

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
});

otpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const otp = Array.from(otpInputs).map(input => input.value).join('');
    
    if (otp.length !== 6) {
        showAlert('الرجاء إدخال جميع الأرقام');
        return;
    }
    
    if (otp === generatedOTP) {
        // تسجيل دخول ناجح
        clearInterval(timerInterval);
        
        // حفظ بيانات المستخدم
        const userData = {
            phone: currentPhone,
            name: 'أحمد محمد',
            loginTime: new Date().toISOString()
        };
        localStorage.setItem('user', JSON.stringify(userData));
        
        // عرض رسالة الترحيب
        showWelcome(userData);
        
        // الذهاب للخطوة 4
        goToStep(4);
    } else {
        showAlert('رمز التحقق غير صحيح');
        clearOTPInputs();
    }
});

// ====== مؤقت العد العكسي ======
function startTimer() {
    let timeLeft = 120; // دقيقتين
    const timerElement = document.getElementById('timer');
    
    timerInterval = setInterval(() => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            btnResend.disabled = false;
            timerElement.textContent = 'انتهى الوقت';
            showAlert('انتهت صلاحية الرمز. الرجاء طلب رمز جديد');
        }
        
        timeLeft--;
    }, 1000);
}

// ====== إعادة إرسال الرمز ======
btnResend.addEventListener('click', () => {
    btnResend.disabled = true;
    clearOTPInputs();
    simulateSendOTP();
});

// ====== الخطوة 4: النجاح ======
document.getElementById('btnGoHome').addEventListener('click', () => {
    window.location.href = 'index.html';
});

// ====== الخطوة 2: زر المتابعة ======
const btnSkipStep2 = document.getElementById('btnSkipStep2');
if (btnSkipStep2) {
    btnSkipStep2.addEventListener('click', () => {
        // هذا الزر يمكن أن ينقل مباشرة للخطوة 3 إذا لم يصل الرمز
        if (!generatedOTP) {
            generatedOTP = String(Math.floor(100000 + Math.random() * 900000));
            console.log('الرمز المولد:', generatedOTP);
            console.log('%c⚠️ رمز التحقق للاختبار: ' + generatedOTP, 'color: red; font-size: 14px; font-weight: bold;');
        }
        goToStep(3);
        startTimer();
    });
}

// ====== دوال مساعدة ======
function goToStep(stepNumber) {
    // إخفاء جميع الخطوات
    [step1, step2, step3, step4].forEach(step => step.classList.add('hidden'));
    
    // إظهار الخطوة المطلوبة
    switch(stepNumber) {
        case 1:
            step1.classList.remove('hidden');
            break;
        case 2:
            step2.classList.remove('hidden');
            displayPhone();
            break;
        case 3:
            step3.classList.remove('hidden');
            displayPhone();
            otpInputs[0].focus();
            break;
        case 4:
            step4.classList.remove('hidden');
            break;
    }
}

function displayPhone() {
    const displayPhone = document.getElementById('displayPhone');
    const verificationPhoneText = document.getElementById('verificationPhoneText');
    if (displayPhone) displayPhone.textContent = currentPhone;
    if (verificationPhoneText) verificationPhoneText.textContent = `لقد أرسلنا رمز التحقق إلى ${currentPhone}`;
}

function showWelcome(userData) {
    const welcomeUser = document.getElementById('welcomeUser');
    if (welcomeUser) {
        welcomeUser.innerHTML = `<p>مرحباً <strong>${userData.name}</strong></p>
                                 <p>${userData.phone}</p>`;
    }
}

function clearOTPInputs() {
    otpInputs.forEach(input => input.value = '');
    otpInputs[0].focus();
}

function showAlert(message) {
    alertMessage.textContent = message;
    alert_box.style.display = 'flex';
    
    setTimeout(() => {
        alert_box.style.display = 'none';
    }, 4000);
}

// ====== معالجة إدخال الأرقام فقط ======
phoneInput.addEventListener('keydown', (e) => {
    const char = String.fromCharCode(e.which);
    if (!/[0-9]/.test(char)) {
        e.preventDefault();
    }
});

// ====== وضع الرقم في عرض الهاتف ======
phoneInput.addEventListener('input', (e) => {
    const value = e.target.value;
    if (value.length === 9) {
        btnContinue.disabled = false;
    } else {
        btnContinue.disabled = true;
    }
});

// ====== تحديث رسالة التحقق ======
const verificationPhoneText = document.getElementById('verificationPhoneText');
if (verificationPhoneText) {
    verificationPhoneText.textContent = `لقد أرسلنا رمز التحقق إلى ${currentPhone}`;
}

// ====== معالجة الإدخال الفارغ ======
document.addEventListener('DOMContentLoaded', () => {
    btnContinue.disabled = true;
    otpInputs[0].focus();
});
