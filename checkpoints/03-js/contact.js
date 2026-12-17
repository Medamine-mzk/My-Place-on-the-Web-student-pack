// Contact page only: live character counter and form validation.
const form = document.querySelector("#contactForm");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
const charCount = document.querySelector("#charCount");
const formMessage = document.querySelector("#formMessage");

const MAX_MESSAGE_LENGTH = 300;
const MIN_MESSAGE_LENGTH = 20;

// 1. Live character counter.
messageInput.addEventListener("input", function () {
  const length = messageInput.value.length;
  charCount.textContent = length + " / " + MAX_MESSAGE_LENGTH;

  if (length > MAX_MESSAGE_LENGTH) {
    charCount.classList.add("over");
    charCount.classList.remove("warn");
  } else if (length > MAX_MESSAGE_LENGTH - 50) {
    charCount.classList.add("warn");
    charCount.classList.remove("over");
  } else {
    charCount.classList.remove("warn");
    charCount.classList.remove("over");
  }
});

// 2. Small helpers used by the three checks.
function showError(input, errorElement, message) {
  errorElement.textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

function showSuccess(input, errorElement) {
  errorElement.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
}

function isValidEmail(value) {
  return value.includes("@") && value.includes(".");
}

// 3. Field checks. Each one returns true or false.
function checkName() {
  const value = nameInput.value.trim();

  if (value.length < 2) {
    showError(nameInput, nameError, "Please enter your name (at least 2 characters).");
    return false;
  }

  showSuccess(nameInput, nameError);
  return true;
}

function checkEmail() {
  const value = emailInput.value.trim();

  if (value === "" || !isValidEmail(value)) {
    showError(emailInput, emailError, "Please enter a valid email address, for example name@example.com.");
    return false;
  }

  showSuccess(emailInput, emailError);
  return true;
}

function checkMessage() {
  const value = messageInput.value.trim();

  if (value.length < MIN_MESSAGE_LENGTH) {
    showError(messageInput, messageError, "Please write at least " + MIN_MESSAGE_LENGTH + " characters.");
    return false;
  }

  if (value.length > MAX_MESSAGE_LENGTH) {
    showError(messageInput, messageError, "Please keep your message under " + MAX_MESSAGE_LENGTH + " characters.");
    return false;
  }

  showSuccess(messageInput, messageError);
  return true;
}

// 4. Validate everything on submit.
form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Store all three results first. If we wrote
  // if (checkName() && checkEmail() && checkMessage()), JavaScript would
  // stop after the first failure and the later errors would never appear.
  const nameOk = checkName();
  const emailOk = checkEmail();
  const messageOk = checkMessage();

  if (nameOk && emailOk && messageOk) {
    formMessage.textContent = "Thanks! Your message passed validation. In a real site, it would now be sent to a server.";
    formMessage.classList.add("success");
    formMessage.classList.remove("error");

    form.reset();
    nameInput.classList.remove("valid");
    emailInput.classList.remove("valid");
    messageInput.classList.remove("valid");

    charCount.textContent = "0 / " + MAX_MESSAGE_LENGTH;
    charCount.classList.remove("warn");
    charCount.classList.remove("over");
  } else {
    formMessage.textContent = "Please fix the fields marked in red.";
    formMessage.classList.add("error");
    formMessage.classList.remove("success");
  }
});
