function validate(event) {
    // Prevent the form from submitting automatically (optional)
    if (event) event.preventDefault();

    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const cpassword = document.getElementById("cpassword");

    let isValid = true;

    // Username Validation
    if (username.value.trim() === "" || username.value.length > 10) {
        showError(username, "username_error", "Username must be under 10 characters");
        isValid = false;
    } else {
        showSuccess(username, "username_error");
    }

    // Email Validation
    if (!email.value.includes("@gmail.com") || email.value.length < 8) {
        showError(email, "email_error", "Please enter a valid Gmail address");
        isValid = false;
    } else {
        showSuccess(email, "email_error");
    }

    // Password Validation
    if (password.value.length < 8 || !password.value.includes(".")) {
        showError(password, "password_error", "Password must be 8+ characters and include '.'");
        isValid = false;
    } else {
        showSuccess(password, "password_error");
    }

    // Confirm Password Validation
    if (cpassword.value !== password.value || cpassword.value.trim() === "") {
        showError(cpassword, "cpassword_error", "Passwords do not match");
        isValid = false;
    } else {
        showSuccess(cpassword, "cpassword_error");
    }

    // ✅ Final Step
    if (isValid) {
        // Show success alert or redirect
        alert("✅ Form submitted successfully!");
        // Example redirect: window.location.href = "success.html";
        // Or clear the form:
        document.querySelectorAll("input").forEach(input => {
            input.value = "";
            input.classList.remove("success");
        });
    }
}

// Helper Functions
function showError(input, errorId, message) {
    input.classList.remove("success");
    input.classList.add("error");
    document.getElementById(errorId).innerText = message;
}

function showSuccess(input, errorId) {
    input.classList.remove("error");
    input.classList.add("success");
    document.getElementById(errorId).innerText = "";
}
