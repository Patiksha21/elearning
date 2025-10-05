document.addEventListener("DOMContentLoaded", () => {
  let currentSlide = 0;
  const slides = document.querySelectorAll(".question-slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const submitBtn = document.getElementById("submitBtn");
  const quizForm = document.getElementById("quizForm");

  if (!slides.length || !quizForm) return; 

  // Show initial slide
  showSlide(currentSlide);

  function showSlide(n) {
    slides.forEach((slide, index) => {
      slide.classList.toggle("active", index === n);
    });

    // Manage button visibility
    prevBtn.style.display = n === 0 ? "none" : "inline-block";
    nextBtn.style.display = n === slides.length - 1 ? "none" : "inline-block";
    submitBtn.style.display = n === slides.length - 1 ? "inline-block" : "none";
  }

  prevBtn.addEventListener("click", () => {
    if (currentSlide > 0) {
      currentSlide--;
      showSlide(currentSlide);
    }
  });

  nextBtn.addEventListener("click", () => {
    if (currentSlide < slides.length - 1) {
      currentSlide++;
      showSlide(currentSlide);
    }
  });

  // Handle form submit
  quizForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Quiz submitted! ✅\nYou can now process answers here.");
  });
});
