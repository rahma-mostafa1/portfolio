
document.addEventListener("DOMContentLoaded", () => {
  // Responsive navigation menu
  const menuButton = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-links");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("show");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    });
    document.addEventListener("click", event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target) && nav.classList.contains("show")) {
        nav.classList.remove("show");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Dark mode preference is saved locally in the browser.
  const themeButton = document.querySelector("#themeToggle");
  if (themeButton) {
    const savedTheme = localStorage.getItem("codestart-theme");
    if (savedTheme === "dark") document.body.classList.add("dark");
    const updateThemeButton = () => {
      const dark = document.body.classList.contains("dark");
      themeButton.textContent = dark ? "☀️" : "🌙";
      themeButton.setAttribute("aria-label", dark ? "تفعيل الوضع الفاتح" : "تفعيل الوضع الليلي");
    };
    updateThemeButton();
    themeButton.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      localStorage.setItem("codestart-theme", document.body.classList.contains("dark") ? "dark" : "light");
      updateThemeButton();
    });
  }

  // Live search and category filter on the courses page.
  const search = document.querySelector("#courseSearch");
  const category = document.querySelector("#courseCategory");
  const cards = [...document.querySelectorAll(".course-card")];
  const empty = document.querySelector("#emptyState");
  const filterCourses = () => {
    const term = (search?.value || "").trim().toLocaleLowerCase();
    const selected = category?.value || "all";
    let visible = 0;
    cards.forEach(card => {
      const matchText = card.textContent.toLocaleLowerCase().includes(term);
      const matchCategory = selected === "all" || card.dataset.category === selected;
      card.hidden = !(matchText && matchCategory);
      if (!card.hidden) visible++;
    });
    if (empty) empty.style.display = visible ? "none" : "block";
  };
  search?.addEventListener("input", filterCourses);
  category?.addEventListener("change", filterCourses);

  // Accessible FAQ accordion.
  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      const mark = button.querySelector(".faq-mark");
      if (mark) mark.textContent = open ? "−" : "+";
    });
  });

  // Front-end form validation: each invalid field receives its own message.
  const form = document.querySelector("#contactForm");
  if (form) {
    const fields = ["name", "email", "message"];
    const showError = (fieldName, message) => {
      const input = form.elements[fieldName];
      const error = document.querySelector(`#${fieldName}Error`);
      input.classList.toggle("invalid", Boolean(message));
      input.setAttribute("aria-invalid", String(Boolean(message)));
      error.textContent = message;
    };
    fields.forEach(name => form.elements[name].addEventListener("input", () => showError(name, "")));
    form.addEventListener("submit", event => {
      event.preventDefault();
      const values = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        message: form.elements.message.value.trim()
      };
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      const errors = {
        name: values.name.length < 2 ? "يرجى كتابة اسم مكوّن من حرفين على الأقل." : "",
        email: !emailPattern.test(values.email) ? "يرجى كتابة بريد إلكتروني صحيح مثل name@example.com." : "",
        message: values.message.length < 10 ? "يرجى كتابة رسالة لا تقل عن 10 أحرف." : ""
      };
      let valid = true;
      fields.forEach(name => {
        showError(name, errors[name]);
        if (errors[name]) valid = false;
      });
      const success = document.querySelector("#formSuccess");
      success.style.display = valid ? "block" : "none";
      if (valid) {
        form.reset();
        success.focus();
      }
    });
  }
});
