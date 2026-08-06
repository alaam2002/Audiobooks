const form = document.querySelector("form");
const userInput = document.querySelector("input[type='text']");
const passwordInput = document.querySelector("input[type='password']");
const eyeIcons = document.querySelector(".eye-icon i");
const errorMessage = document.querySelector(".error");

if (eyeIcons) {
  eyeIcons.addEventListener("click", togglePassword);
}

function togglePassword() {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    eyeIcons.className = "fa-solid fa-eye";
  } else {
    passwordInput.type = "password";
    eyeIcons.className = "fa-solid fa-eye-slash";
  }
}

function getErrors(user, pass) {
  let errors = [];

  if (user.value.trim() === "") {
    errors.push("Username can't be empty");
  }

  if (pass.value.trim() === "") {
    errors.push("Password can't be empty");
  }

  return errors;
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let error = getErrors(userInput, passwordInput);

    if (error.length > 0) {
      errorMessage.innerHTML = error.join("<br>");
    } else {
      errorMessage.innerHTML = "";
      localStorage.setItem("username", userInput.value);
      window.location.href = "website.html";
    }
  });
}