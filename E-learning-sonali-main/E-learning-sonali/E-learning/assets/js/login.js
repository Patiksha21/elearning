document.querySelector("#login-form form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;
    console.log(email,password)

    try {
        const response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
            const data = await response.json();
            alert("Login successful!");
            console.log("Response:", data);
            // Optional: store token or redirect
            // localStorage.setItem("token", data.token);
            // window.location.href = "dashboard.html";
        } else {
            alert("Invalid email or password");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Server not reachable. Check if Spring Boot is running.");
    }
});

