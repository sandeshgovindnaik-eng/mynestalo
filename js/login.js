document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload

    // Get values from input
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const messageEl = document.getElementById("loginMessage");

    // Default credentials
    const defaultUser = {
        username: "sandy",
        password: "sandy1997"
    };

    // Check credentials
    if(username === defaultUser.username && password === defaultUser.password){
        messageEl.style.color = "green";
        messageEl.textContent = "Login successful! Redirecting...";

        // Save login status in session storage (optional, for protected pages)
        sessionStorage.setItem("isLoggedIn", "true");

        // Redirect to index.html after 1 second
        setTimeout(() => {
            window.location.href = "http://localhost:5500/index.html";
        }, 1000);
    } else {
        messageEl.style.color = "red";
        messageEl.textContent = "Invalid username or password!";
    }
});
