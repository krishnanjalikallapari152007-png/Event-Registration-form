
const form = document.getElementById("registrationForm");
const successSection = document.getElementById("successSection");
const registrationSection = document.getElementById("registration-section");
const formStatus = document.getElementById("formStatus");
const summary = document.getElementById("summary");

const fields = {
  name: document.getElementById("name"),
  email: document.getElementById("email"),
  phone: document.getElementById("phone"),
  year: document.getElementById("year"),
  terms: document.getElementById("terms")
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\d{10}$/;

function getWorkshop() {
  return form.querySelector('input[name="workshop"]:checked');
}

function showError(field, message) {
  const error = document.getElementById(field + "Error");
  error.textContent = message ? "⚠ " + message : "";

  if (field === "workshop") {
    form.querySelectorAll('input[name="workshop"]').forEach(input => {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    });
    return;
  }

  fields[field].classList.toggle("invalid", Boolean(message));
  fields[field].setAttribute("aria-invalid", message ? "true" : "false");
}

function validateField(field) {
  let message = "";

  switch (field) {
    case "name":
      if (!fields.name.value.trim()) {
        message = "Please enter your full name.";
      }
      break;

    case "email":
      if (!fields.email.value.trim()) {
        message = "Please enter your email address.";
      } else if (!emailPattern.test(fields.email.value.trim())) {
        message = "Please enter a valid email address.";
      }
      break;

    case "phone":
      if (!fields.phone.value.trim()) {
        message = "Please enter your phone number.";
      } else if (!phonePattern.test(fields.phone.value.trim())) {
        message = "Phone number must contain exactly 10 digits.";
      }
      break;

    case "year":
      if (!fields.year.value) {
        message = "Please select your year of study.";
      }
      break;

    case "workshop":
      if (!getWorkshop()) {
        message = "Please choose a workshop.";
      }
      break;

    case "terms":
      if (!fields.terms.checked) {
        message = "You must accept the terms and conditions.";
      }
      break;
  }

  showError(field, message);
  return !message;
}

function validateAll() {
  const checks = [
    "name",
    "email",
    "phone",
    "year",
    "workshop",
    "terms"
  ];

  return checks.map(validateField).every(Boolean);
}

// Validate individual fields as the user corrects them.
["name", "email", "phone", "year"].forEach(field => {
  fields[field].addEventListener("input", () => {
    validateField(field);
  });

  fields[field].addEventListener("change", () => {
    validateField(field);
  });
});

fields.terms.addEventListener("change", () => {
  validateField("terms");
});

form.querySelectorAll('input[name="workshop"]').forEach(input => {
  input.addEventListener("change", () => {
    validateField("workshop");
  });
});

// Keep phone input numeric.
fields.phone.addEventListener("input", () => {
  fields.phone.value = fields.phone.value.replace(/\D/g, "").slice(0, 10);
});

function addSummaryItem(label, value) {
  const wrapper = document.createElement("div");
  const term = document.createElement("dt");
  const description = document.createElement("dd");

  term.textContent = label;
  description.textContent = value;

  wrapper.append(term, description);
  summary.appendChild(wrapper);
}

form.addEventListener("submit", event => {
  event.preventDefault();

  formStatus.textContent = "";

  if (!validateAll()) {
    formStatus.textContent =
      "⚠ Please correct all errors before submitting.";

    const firstInvalid = form.querySelector('[aria-invalid="true"]');
    if (firstInvalid) firstInvalid.focus();

    return;
  }

  const workshop = getWorkshop();

  summary.replaceChildren();

  addSummaryItem("Full Name", fields.name.value.trim());
  addSummaryItem("Email", fields.email.value.trim());
  addSummaryItem("Phone", fields.phone.value);
  addSummaryItem("Year of Study", fields.year.value);
  addSummaryItem("Workshop", workshop.value);
  addSummaryItem("Terms", "Accepted");

  registrationSection.hidden = true;
  successSection.hidden = false;

  document.getElementById("successHeading").focus();
});

document.getElementById("registerAgain").addEventListener("click", () => {
  form.reset();

  Object.keys(fields).forEach(field => {
    showError(field, "");
  });

  showError("workshop", "");
  formStatus.textContent = "";
  summary.replaceChildren();

  successSection.hidden = true;
  registrationSection.hidden = false;
  fields.name.focus();
});
