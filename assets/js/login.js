const form = document.getElementById("loginForm");
const roleSelect = document.getElementById("role");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// feedback elements
const roleFeedback = document.querySelector("#role + .invalid-feedback");
const emailFeedback = document.querySelector("#email + .invalid-feedback");
const passwordFeedback = document.querySelector("#password + .invalid-feedback");

// toggle password
const togglePwdSpan = document.getElementById("togglePassword");

if (togglePwdSpan) {
    togglePwdSpan.addEventListener("click", function () {
        const type = passwordInput.type === "password" ? "text" : "password";
        passwordInput.type = type;

        this.innerHTML =
            type === "password"
                ? '<i class="far fa-eye-slash"></i> Show'
                : '<i class="far fa-eye"></i> Hide';
    });
}

// email validator
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// reset field
function resetField(field) {
    field.classList.remove("is-invalid");
}

// ========================
// REAL-TIME VALIDATION
// ========================

emailInput.addEventListener("input", () => {
    resetField(emailInput);

    if (emailInput.value && !isValidEmail(emailInput.value)) {
        emailInput.classList.add("is-invalid");
        emailFeedback.innerText = "Invalid email format";
    }
});

passwordInput.addEventListener("input", () => {
    resetField(passwordInput);

    if (passwordInput.value.length > 0 && passwordInput.value.length < 3) {
        passwordInput.classList.add("is-invalid");
        passwordFeedback.innerText = "Minimum 3 characters";
    }
});

roleSelect.addEventListener("change", () => {
    resetField(roleSelect);
});

// ========================
// FORM SUBMIT VALIDATION
// ========================

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // reset all
    [roleSelect, emailInput, passwordInput].forEach(el =>
        el.classList.remove("is-invalid")
    );

    // ROLE
    if (!roleSelect.value) {
        roleSelect.classList.add("is-invalid");
        isValid = false;
    }

    // EMAIL
    if (!emailInput.value) {
        emailInput.classList.add("is-invalid");
        emailFeedback.innerText = "Email is required";
        isValid = false;
    } else if (!isValidEmail(emailInput.value)) {
        emailInput.classList.add("is-invalid");
        emailFeedback.innerText = "Enter a valid email";
        isValid = false;
    }

    // PASSWORD
    if (!passwordInput.value) {
        passwordInput.classList.add("is-invalid");
        passwordFeedback.innerText = "Password is required";
        isValid = false;
    } else if (passwordInput.value.length < 3) {
        passwordInput.classList.add("is-invalid");
        passwordFeedback.innerText = "Minimum 3 characters";
        isValid = false;
    }

    // UX: focus first error
    if (!isValid) {
        const firstInvalid = document.querySelector(".is-invalid");
        if (firstInvalid) {
            firstInvalid.focus();
        }

        showDynamicAlert("Please fix the errors before submitting");
        return;
    }

    // SUCCESS (Frontend only)
    showDynamicAlert("Login successful!", "success");

    // simulate redirect
    setTimeout(() => {
        console.log("Redirecting...");
    }, 1000);
});

// ========================
// ALERT SYSTEM
// ========================

function showDynamicAlert(message, type = "error") {
    const existing = document.querySelector(".dynamic-alert");
    if (existing) existing.remove();

    const alert = document.createElement("div");
    alert.className = "alert-custom dynamic-alert";

    if (type === "success") {
        alert.style.background = "#e6fffa";
        alert.style.color = "#065f46";
    } else {
        alert.style.background = "#fff0f0";
    }

    alert.innerHTML = `
        <i class="fas fa-exclamation-circle"></i> ${message}
    `;

    form.prepend(alert);

    setTimeout(() => {
        alert.style.opacity = "0";
        setTimeout(() => alert.remove(), 400);
    }, 2500);
}