// ===== ملف JavaScript واحد لكل الصفحات =====
// فيه شيئين فقط: (1) زر القائمة بالموبايل  (2) التحقق من نموذج التواصل

// ---------- 1) زر القائمة ----------
const toggleButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

if (toggleButton && nav) {
  toggleButton.addEventListener("click", function () {
    // نضيف/نشيل الكلاس open فيظهر أو يختفي المنيو
    const isOpen = nav.classList.toggle("open");
    // نخبر قارئات الشاشة إذا القائمة مفتوحة
    toggleButton.setAttribute("aria-expanded", isOpen);
  });
}

// ---------- 2) التحقق من النموذج ----------
const form = document.querySelector("#contact-form");

if (form) {
  const fields = {
    name: document.querySelector("#name"),
    email: document.querySelector("#email"),
    subject: document.querySelector("#subject"),
    message: document.querySelector("#message")
  };
  const successBox = document.querySelector("#form-success");

  // دالة تعرض رسالة خطأ تحت الحقل (أو تمسحها إذا الرسالة فارغة)
  function showError(field, text) {
    const errorEl = document.querySelector("#" + field.id + "-error");
    errorEl.textContent = text;
    field.classList.toggle("invalid", text !== "");
  }

  // دالة تفحص كل الحقول وترجع true إذا كلشي صح
  function validate() {
    let ok = true;

    if (fields.name.value.trim().length < 3) {
      showError(fields.name, "اكتب اسمك (3 أحرف على الأقل).");
      ok = false;
    } else { showError(fields.name, ""); }

    // نمط بسيط للبريد: شي@شي.شي
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(fields.email.value.trim())) {
      showError(fields.email, "اكتب بريد إلكتروني صحيح مثل name@example.com");
      ok = false;
    } else { showError(fields.email, ""); }

    if (fields.subject.value.trim() === "") {
      showError(fields.subject, "اكتب موضوع الرسالة.");
      ok = false;
    } else { showError(fields.subject, ""); }

    if (fields.message.value.trim().length < 10) {
      showError(fields.message, "الرسالة قصيرة، اكتب 10 أحرف على الأقل.");
      ok = false;
    } else { showError(fields.message, ""); }

    return ok;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();            // نمنع إرسال الصفحة (ماكو سيرفر)
    successBox.classList.add("hidden");

    if (validate()) {
      form.reset();
      successBox.classList.remove("hidden");   // نعرض رسالة النجاح
    }
  });
}
