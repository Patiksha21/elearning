 // Animate the overall progress bar smoothly
const progressBar = document.querySelector('.progress-bar');
const targetWidth = parseInt(progressBar.style.width); // 50 from HTML

let currentWidth = 0;

function animateProgress() {
  if(currentWidth < targetWidth){
    currentWidth++;
    progressBar.style.width = currentWidth + '%';
    progressBar.textContent = currentWidth + '% Completed';
    requestAnimationFrame(animateProgress);
  }
}

// Start animation on page load
window.addEventListener('DOMContentLoaded', animateProgress);


<script>
  const overallProgress = localStorage.getItem("videoProgress") || 0;
  document.querySelector(".progress-bar").style.width = overallProgress + "%";
  document.querySelector(".progress-bar").textContent =
    Math.round(overallProgress) + "% Completed";

  // Optional: Update course badge too
  const badge = document.querySelector(".badge");
  if (badge) badge.textContent = Math.round(overallProgress) + "% Complete";
</script>
