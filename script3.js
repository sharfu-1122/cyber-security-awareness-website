avascript
function checkPasswordStrength() {
    const password = document.getElementById("password").value;
    const strengthOutput = document.getElementById("strength-output");

    // Simple password strength check based on length and character variety
    let strength = "Weak";
    if (password.length >= 8) {
        if (/[A-Z]/.test(password) && /[0-9]/.test(password)) {
            strength = "Strong";
        } else {
            strength = "Medium";
        }
    }

    // Display the strength
    strengthOutput.innerText = `Password Strength: ${strength}`;
    if (strength === "Strong") {
        strengthOutput.style.color = "green";
    } else if (strength === "Medium") {
        strengthOutput.style.color = "orange";
    } else {
        strengthOutput.style.color = "red";
    }
}

