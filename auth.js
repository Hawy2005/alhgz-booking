(function () {
  const USER_KEY = "alhgzUser";
  const phoneForm = document.getElementById("phoneForm");
  const otpForm = document.getElementById("otpForm");
  const phoneInput = document.getElementById("phoneInput");
  const otpInput = document.getElementById("otpInput");
  const resendOtp = document.getElementById("resendOtp");
  const alertBox = document.getElementById("alertBox");
  const otpHint = document.getElementById("otpHint");
  const welcomeText = document.getElementById("welcomeText");
  const steps = Array.from(document.querySelectorAll(".step"));
  const dots = Array.from(document.querySelectorAll(".steps-indicator .dot"));

  let savedPhone = "";
  // مخصص للعرض التجريبي فقط: يجب إزالة توليد/تحقق OTP من الواجهة بالكامل في الإنتاج.
  let activeOtp = "";

  const showStep = (stepNumber) => {
    steps.forEach((step) => step.classList.toggle("active", step.dataset.step === String(stepNumber)));
    dots.forEach((dot, idx) => dot.classList.toggle("active", idx + 1 <= stepNumber));
  };

  const showAlert = (message) => {
    alertBox.textContent = message;
    alertBox.classList.remove("hidden");
  };

  const hideAlert = () => {
    alertBox.classList.add("hidden");
  };

  const generateOtp = () => {
    // تنبيه: هذا OTP تجريبي في الواجهة فقط ويجب عدم استخدامه في الإنتاج بدون تحقق خلفي آمن.
    console.warn("Demo OTP mode: verification is simulated in frontend only.");
    activeOtp = String(Math.floor(100000 + Math.random() * 900000));
    if (otpHint) {
      otpHint.textContent = `رمز تجريبي للاختبار: ${activeOtp}`;
      otpHint.classList.remove("hidden");
    }
    return activeOtp;
  };

  const simulateOtpFlow = () => {
    hideAlert();
    showStep(2);
    generateOtp();
    setTimeout(() => showStep(3), 1600);
  };

  const isValidSaudiPhone = (phone) => /^\+9665\d{8}$/.test(phone.trim());

  phoneForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    hideAlert();

    const phone = phoneInput.value.replace(/\s+/g, "");
    if (!isValidSaudiPhone(phone)) {
      showAlert("رقم الجوال غير صحيح. تأكد أنه يبدأ بـ +9665 ويتكون من 13 خانة.");
      return;
    }

    savedPhone = phone;
    simulateOtpFlow();
  });

  resendOtp?.addEventListener("click", () => {
    hideAlert();
    simulateOtpFlow();
    setTimeout(() => showAlert("تم إعادة إرسال الرمز، أدخله الآن لإكمال تسجيل الدخول."), 1700);
  });

  otpForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    hideAlert();

    const otp = otpInput.value.trim();
    if (!/^\d{6}$/.test(otp)) {
      showAlert("رمز التحقق يجب أن يكون 6 أرقام.");
      return;
    }

    if (otp !== activeOtp) {
      showAlert("رمز التحقق غير صحيح. حاول مرة أخرى.");
      return;
    }

    const user = {
      name: "عضو الحجز السريع",
      phone: savedPhone,
      loggedInAt: new Date().toISOString(),
    };

    localStorage.setItem(USER_KEY, JSON.stringify(user));
    welcomeText.textContent = `أهلاً ${user.name}، تم تسجيل دخولك بنجاح.`;
    showStep(4);
  });

  otpInput?.addEventListener("input", () => {
    otpInput.value = otpInput.value.replace(/\D/g, "").slice(0, 6);
  });

  const existingUserRaw = localStorage.getItem(USER_KEY);
  if (existingUserRaw) {
    try {
      const user = JSON.parse(existingUserRaw);
      if (user?.phone) {
        window.location.replace("index.html");
      }
    } catch (_error) {
      localStorage.removeItem(USER_KEY);
    }
  }
})();
