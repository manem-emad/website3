// Login form handling
document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let email = document.getElementById("email").value;
      let password = document.getElementById("password").value;

      // هنا تقدر تبعت البيانات للسيرفر أو تعمل أي حاجة
      alert("Email: " + email + "\nPassword: " + password);
    });
  }
});








document.addEventListener("DOMContentLoaded", function () {
  const navItems = document.querySelectorAll(".navbar-nav .nav-item");

  navItems.forEach(item => {
    item.addEventListener("click", function (e) {
      e.stopPropagation(); // عشان الكلك ميطلعش لبره النافبار
      navItems.forEach(i => i.classList.remove("active-border"));
      this.classList.add("active-border");
    });
  });

  // لو دوست في أي مكان بره النافبار يشيل البوردر
  document.addEventListener("click", function () {
    navItems.forEach(i => i.classList.remove("active-border"));
  });
});





document.getElementById("copyBtn").addEventListener("click", function () {
  const textArea = document.getElementById("translateBox");
  textArea.select();
  textArea.setSelectionRange(0, 99999); // for mobile
  navigator.clipboard.writeText(textArea.value);

  // Show modal
  const copyModal = new bootstrap.Modal(document.getElementById("copyModal"));
  copyModal.show();
});

document.getElementById("copyBtn1").addEventListener("click", function () {
  const textArea = document.getElementById("translateBox");
  textArea.select();
  textArea.setSelectionRange(0, 99999); // for mobile
  navigator.clipboard.writeText(textArea.value);

  // Show modal
  const copyModal = new bootstrap.Modal(document.getElementById("copyModal"));
  copyModal.show();
});

document.getElementById("copyBtn2").addEventListener("click", function () {
  const textArea = document.getElementById("translateBox");
  textArea.select();
  textArea.setSelectionRange(0, 99999); // for mobile
  navigator.clipboard.writeText(textArea.value);

  // Show modal
  const copyModal = new bootstrap.Modal(document.getElementById("copyModal"));
  copyModal.show();
});
