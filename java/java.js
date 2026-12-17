var btn = document.getElementById("menu-btn");
var menu = document.getElementById("menu");

btn.addEventListener("click", function () {
  menu.classList.toggle("open");
});

// contact form check (runs only on the contact page)
var form = document.getElementById("contact-form");

if (form) {
 form.addEventListener("submit", function (e) {
e.preventDefault();
 var msg = document.getElementById("msg");
 var email = document.getElementById("email");
var fields = form.querySelectorAll("input, textarea");

 for (var i = 0; i < fields.length; i++) {
  if (fields[i].value.trim() === "") {
 msg.textContent = "يرجى ملء جميع الحقول.";
msg.className = "error";
 fields[i].focus();
 return;
}
 }

if (email.value.indexOf("@") === -1) {
 msg.textContent = "البريد الإلكتروني غير صحيح.";
 msg.className = "error";
 return;
}

 msg.textContent = "تم إرسال رسالتك، شكراً لك!";
 msg.className = "ok";
form.reset();
 });
}