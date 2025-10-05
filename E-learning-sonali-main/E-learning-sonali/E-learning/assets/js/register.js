document.querySelector("#register-form form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const fullName = document.querySelector("#register-form input[type='text']").value;
    const email = document.querySelector("#register-form input[type='email']").value;
    const password = document.querySelectorAll("#register-form input[type='password']")[0].value;
    const confirmPassword = document.querySelectorAll("#register-form input[type='password']")[1].value;

    if (password !== confirmPassword) {
        alert("Passwords do not match ❌");
        return;
    }

    const response = await fetch("http://localhost:8080/api/auth/register",  {
 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password })
    });

    if (response.ok) {
        alert("Registration successful ✅ Now you can login");
        showLogin(); // Switch back to login form
    } else {
        const errorText = await response.text();
        alert("Error: " + errorText);
    }
});
