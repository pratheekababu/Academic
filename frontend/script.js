// Register User (Temporary LocalStorage demo)
function registerUser() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;
    const role = document.getElementById("regRole").value;

    const user = { name, email, password, role };

    localStorage.setItem("user_" + email, JSON.stringify(user));

    alert("Registration Successful!");
    window.location.href = "login.html";
}

// Login User
function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const role = document.getElementById("loginRole").value;

    const storedUser = JSON.parse(localStorage.getItem("user_" + email));

    if (!storedUser) {
        alert("User not found!");
        return;
    }

    if (storedUser.password === password && storedUser.role === role) {

        localStorage.setItem("loggedInUser", JSON.stringify(storedUser));

        if (role === "student") {
            window.location.href = "student-dashboard.html";
        } else {
            alert("Only student dashboard implemented.");
        }

    } else {
        alert("Invalid Credentials!");
    }
}

// Load Student Data on Dashboard
window.onload = function () {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (user && user.role === "student") {
        document.getElementById("studentName").innerText = user.name;
        document.getElementById("studentEmail").innerText = user.email;
    }
}

// Logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

// Switch Dashboard Sections
function showSection(section) {
    document.getElementById("profileSection").style.display = "none";
    document.getElementById("recordsSection").style.display = "none";

    if (section === "profile") {
        document.getElementById("profileSection").style.display = "block";
    } else {
        document.getElementById("recordsSection").style.display = "block";
    }
}