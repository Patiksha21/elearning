// ===== COUNTER ANIMATION =====
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const target = parseFloat(counter.getAttribute('data-target'));
  let count = 0;

  const updateCount = () => {
    // Determine increment: small numbers get 0.1, big numbers get integer steps
    let increment = target < 10 ? 0.1 : Math.ceil(target / 200);

    if (count < target) {
      count += increment;
      // For small numbers use 1 decimal, else integer
      counter.innerText = target < 10 ? count.toFixed(1) : count;
      setTimeout(updateCount, 20);
    } else {
      // Ensure exact target value at the end
      counter.innerText = target < 10 ? target.toFixed(1) : target;
    }
  };

  updateCount();
});

// ===== BUTTON FUNCTIONS =====
function exploreCourses() {
  // Redirect to courses section or page
  window.location.href = "#courses"; // If same page
  // window.location.href = "/courses.html"; // If separate page
}

function enrollNow() {
  // Redirect to signup or course listing page
  window.location.href = "/signup.html"; // Replace with your signup page
}

// ===== ADD EVENT LISTENERS =====
document.addEventListener("DOMContentLoaded", () => {
  const exploreBtn = document.querySelector(".btn-primary");
  const enrollBtn = document.querySelector(".btn-secondary");

  if (exploreBtn) exploreBtn.addEventListener("click", exploreCourses);
  if (enrollBtn) enrollBtn.addEventListener("click", enrollNow);
});
