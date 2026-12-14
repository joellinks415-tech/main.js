/**
 * MobiWash Online Booking System - Login Module
 * File: main.js
 * Description: Handles form validation, basic authentication, error modal display,
 * and responsive sidebar navigation toggling.
 */

document.addEventListener("DOMContentLoaded", () => {
  // =========================================================================
  // 1. DOM ELEMENT REFERENCES
  // IMPORTANT: Replace these selectors with the exact IDs/classes from your HTML
  // =========================================================================
  const loginForm = document.querySelector("#login-form"); // e.g., ".login-form"
  const usernameInput = document.querySelector("#username"); // e.g., "#email"
  const passwordInput = document.querySelector("#password");

  const errorModal = document.querySelector("#error-modal"); // e.g., ".modal"
  const closeModalBtn = document.querySelector("#close-modal"); // e.g., ".close-btn"

  const sidebar = document.querySelector("#sidebar"); // e.g., ".sidebar"
  const toggleBtn = document.querySelector("#toggle-btn"); // e.g., ".nav-toggle"
  const navLinks = document.querySelectorAll(".nav-links a"); // Links inside sidebar

  // Hardcoded credentials for validation (update if specific ones were provided)
  const VALID_USER = "admin";
  const VALID_PASS = "1234";

  // =========================================================================
  // 2. MODAL MANAGEMENT FUNCTIONS
  // =========================================================================

  /**
   * Hides the error modal on initial load and when dismissed by the user.
   */
  function hideModal() {
    if (!errorModal) return;
    errorModal.style.display = "none";
    // If your CSS uses a class like .hidden or .active, toggle it instead:
    // errorModal.classList.add("hidden");
  }

  /**
   * Displays the error modal when login credentials fail validation.
   */
  function showModal() {
    if (!errorModal) return;
    errorModal.style.display = "flex"; // Use "block" if your CSS isn't flexbox
    // errorModal.classList.remove("hidden");
  }

  // Ensure modal is hidden when the page loads
  hideModal();

  // Close modal when clicking the close button
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", hideModal);
  }

  // Close modal when clicking outside the modal box
  window.addEventListener("click", (event) => {
    if (event.target === errorModal) {
      hideModal();
    }
  });

  // =========================================================================
  // 3. LOGIN FORM VALIDATION & AUTHENTICATION HANDLING
  // =========================================================================

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      // Prevent default form submission (stops page refresh)
      event.preventDefault();

      const username = usernameInput.value.trim();
      const password = passwordInput.value.trim();

      // Check for empty fields or invalid credentials
      if (username === "" || password === "") {
        showModal();
        return;
      }

      // Authenticate credentials
      if (username === VALID_USER && password === VALID_PASS) {
        // Redirect to the main application upon success
        window.location.href = "index.html";
      } else {
        // Trigger error modal on invalid login attempt
        showModal();
      }
    });
  }

  // =========================================================================
  // 4. SIDEBAR NAVIGATION TOGGLE FUNCTIONALITY
  // =========================================================================

  let isSidebarOpen = false;

  /**
   * Updates sidebar width, icon rotation, and link opacity smoothly.
   * Note: Preserves existing CSS transitions by modifying inline properties
   * or toggling pre-defined CSS classes.
   */
  function updateSidebarState() {
    if (!sidebar || !toggleBtn) return;

    if (isSidebarOpen) {
      // Open State
      sidebar.style.width = "272px";
      toggleBtn.style.transform = "rotate(90deg)";
      navLinks.forEach((link) => {
        link.style.opacity = "1";
        link.style.pointerEvents = "auto";
      });
    } else {
      // Closed State
      sidebar.style.width = "50px";
      toggleBtn.style.transform = "rotate(0deg)";
      navLinks.forEach((link) => {
        link.style.opacity = "0";
        link.style.pointerEvents = "none";
      });
    }
  }

  // Initialize sidebar in the closed state on page load
  updateSidebarState();

  // Toggle sidebar state on button click
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isSidebarOpen = !isSidebarOpen;
      updateSidebarState();
    });
  }
});
