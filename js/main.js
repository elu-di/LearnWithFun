document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const loginSection = document.getElementById("loginSection");
  const loginForm = document.getElementById("loginForm");
  const loginCard = document.getElementById("loginCard");

  // Toggle login form visibility when nav button is clicked
  loginBtn.addEventListener("click", (e) => {
    e.preventDefault();
    loginSection.classList.toggle("hidden");

    // Scroll to form smoothly if now visible
    if (!loginSection.classList.contains("hidden")) {
      loginSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // Handle form submission
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = document.getElementById("username").value;

    // Replace form content with welcome message
    loginCard.innerHTML = `
      <h2>🎉 Welcome, ${username}!</h2>
      <p>You are now logged in.</p>
    `;

    // Scroll to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
