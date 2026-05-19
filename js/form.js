"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const email = document.getElementById("email");
  const confirmEmail = document.getElementById("confirmEmail");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (email.value.trim() !== confirmEmail.value.trim()) {
      alert("Email addresses do not match. Please re-enter them.");
      confirmEmail.focus();
      confirmEmail.select();
      return;
    }
  });
});
