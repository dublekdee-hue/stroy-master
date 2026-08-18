const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-menu");

burger.addEventListener("click", () => {
  nav.classList.toggle("active");
});
const measureBtn = document.querySelector(".btn");
const overlay = document.querySelector(".modal-overlay");
const closeBtn = document.querySelector(".modal-close");
const modalForm = document.querySelector(".modal-form");

// Открыть модалку
measureBtn.addEventListener("click", () => {
  overlay.classList.add("open");
});

// Закрыть по крестику
closeBtn.addEventListener("click", () => {
  overlay.classList.remove("open");
});

// Закрыть по клику на фон
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) {
    overlay.classList.remove("open");
  }
});

// Закрыть по Escape
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    overlay.classList.remove("open");
  }
});

// Отправка формы в модалке
modalForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = modalForm.querySelector('input[type="text"]').value.trim();
  const phone = modalForm.querySelector('input[type="tel"]').value.trim();

  if (name === "" || phone === "") {
    alert("Заполните все поля");
    return;
  }

  alert("Спасибо, " + name + "! Мы перезвоним вам.");
  modalForm.reset();
  overlay.classList.remove("open");
});

const form = document.querySelector(".callback-form");
const inputName = document.querySelector('input[type="text"]');
const inputPhone = document.querySelector('input[type="tel"]');

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = inputName.value.trim();
  const phone = inputPhone.value.trim();

  if (name === "" || phone === "") {
    alert("Заполните все поля");
    return;
  }
  alert("Спасибо " + name + "! Мы перезвоним Вам");

  inputName.value = "";
  inputPhone.value = "";
});
