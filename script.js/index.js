
// ================= ACCOUNT VARIABLES =================

let savedusername = "";
let savedpassword = "";
let accountCreated = false;


// ================= SHOW SIGN UP =================

function showSignup() {

    // Hide Login and show Sign Up
    document.getElementById("loginBox").style.display = "none";
    document.getElementById("signupBox").style.display = "block";

    // Clear Login fields
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    // Clear messages
    document.getElementById("loginMessage").textContent = "";
    document.getElementById("message").textContent = "";

    // Clear Sign Up fields
    document.getElementById("savedusername").value = "";
    document.getElementById("savedpassword").value = "";
}


// ================= SHOW LOGIN =================

function showLogin() {

    // Hide Sign Up and show Login
    document.getElementById("signupBox").style.display = "none";
    document.getElementById("loginBox").style.display = "block";

    // Clear Login fields
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    // Clear messages
    document.getElementById("message").textContent = "";
    document.getElementById("loginMessage").textContent = "";

    // Hide Create Account only if an account was created
    if (accountCreated) {
        document.getElementById("createAccountSection").style.display = "none";
    }
    else {
        document.getElementById("createAccountSection").style.display = "block";
    }
}


// ================= SIGN UP =================

function Signup() {

    savedusername = document.getElementById("savedusername").value.trim();
    savedpassword = document.getElementById("savedpassword").value;

    if (savedusername === "" || savedpassword.trim() === "") {

        document.getElementById("message").textContent =
            "Please enter a username and password.";

    }

    else {

        // Account successfully created
        accountCreated = true;

        // Clear Sign Up message
        document.getElementById("message").textContent = "";

        // Hide Sign Up and show Login
        document.getElementById("signupBox").style.display = "none";
        document.getElementById("loginBox").style.display = "block";

        // Hide Create Account section
        document.getElementById("createAccountSection").style.display = "none";

        // Keep Login fields empty
        document.getElementById("username").value = "";
        document.getElementById("password").value = "";

        // Clear Login message
        document.getElementById("loginMessage").textContent = "";
    }
}


// ================= LOGIN =================

function Login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value;

    if (username === "" || password.trim() === "") {

        document.getElementById("loginMessage").textContent =
            "Please enter your username and password.";

    }

    else if (!accountCreated) {

        document.getElementById("loginMessage").textContent =
            "Please sign up first.";

    }

    else if (
        username === savedusername &&
        password === savedpassword
    ) {

        window.location.href = "homepage.html";

    }

    else {

        document.getElementById("loginMessage").textContent =
            "Sign up first";

    }
}
