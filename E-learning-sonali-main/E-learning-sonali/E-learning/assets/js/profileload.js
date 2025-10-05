document.addEventListener("DOMContentLoaded", () => {
  const profileModal = document.getElementById("profileModal");

  profileModal.addEventListener("show.bs.modal", async () => {
    // 👉 Example: fetch profile for logged-in user
    const email = localStorage.getItem("userEmail"); // store email after login
    if (!email) {
      alert("User not logged in");
      return;
    }

    const response = await fetch(`/api/profile/${encodeURIComponent(email)}`);
    if (response.ok) {
      const user = await response.json();

      // Update modal content dynamically
      document.querySelector("#profileModal .modal-title").textContent = "User Profile";
      document.querySelector("#profileModal img").src = "https://via.placeholder.com/100"; 
      document.querySelector("#profileModal h5").textContent = user.fullName;
      document.querySelector("#profileModal .text-muted").textContent = user.gender || "N/A";
      document.querySelector("#profileModal p:nth-of-type(1)").innerHTML = `<strong>Date of Birth:</strong> ${user.dob || "N/A"}`;
      document.querySelector("#profileModal p:nth-of-type(2)").innerHTML = `<strong>Mobile:</strong> ${user.mobile || "N/A"}`;
    } else {
      alert("Profile not found");
    }
  });
});
