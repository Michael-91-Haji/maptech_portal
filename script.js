document.addEventListener("DOMContentLoaded", () => {
    
    const form = document.getElementById("login-form");
    const inputUsername = document.getElementById("username");
    const inputPassword = document.getElementById("password");
    const login = document.getElementById("login-btn");
    const usernameError = document.getElementById("errorMessage");
    const passwordError = document.getElementById("errorMessage2");
    const errorWrapper = document.getElementById("error-wrapper");
    const closeBtn = document.getElementById("close");
    const wrongCredential = document.getElementById("wrongCredential");

    closeBtn.addEventListener("click", () => {
        errorWrapper.style.display = "none";
    })

    login.addEventListener("click", () => {
        event.preventDefault();
        const enteredUsername = inputUsername.value.trim();
        const enteredPassword = inputPassword.value.trim();

        if (enteredUsername === "admin@maptech.com" && enteredPassword === "admin@123"){
            form.submit();
            window.location.href = "admin_dashboard.html";
        }
        else if (enteredUsername === "" && enteredPassword == "" ){
            usernameError.innerText = "Username is required!";
            passwordError.innerText = "Password is reqired!";
        }
        else if (enteredUsername !== "" && enteredPassword == "" ){
            usernameError.innerText = "";
            passwordError = "Password is reqired!";
        }
        else if (enteredUsername === "" && enteredPassword !== ""){
            usernameError.innerText = "Username is required!";
            passwordError.innerText = "";
        }
        else {
            errorWrapper.style.display = "block";
            wrongCredential.innerText = "Invalid Username or Password!";
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

