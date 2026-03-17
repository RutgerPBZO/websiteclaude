// Back to top functionality
document.addEventListener("DOMContentLoaded", () => {
  const backToTopButton = document.querySelector(".back-to-top")

  if (backToTopButton) {
    // Show/hide back to top button based on scroll position
    function toggleBackToTop() {
      if (window.pageYOffset > 600) {
        backToTopButton.classList.add("visible")
      } else {
        backToTopButton.classList.remove("visible")
      }
    }

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    // Add scroll listener
    window.addEventListener("scroll", toggleBackToTop)

    // Smooth scroll to top (only if user doesn't prefer reduced motion)
    backToTopButton.addEventListener("click", (e) => {
      if (!prefersReducedMotion) {
        e.preventDefault()
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      // If user prefers reduced motion, let the default anchor behavior work
    })

    // Initial check
    toggleBackToTop()
  }

  // Mobile menu toggle (if needed in future)
  const mobileMenuButton = document.querySelector(".mobile-menu-button")
  const mobileMenu = document.querySelector(".mobile-menu")

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      const isExpanded = mobileMenuButton.getAttribute("aria-expanded") === "true"
      mobileMenuButton.setAttribute("aria-expanded", !isExpanded)
      mobileMenu.classList.toggle("open")
    })
  }

  // Search functionality placeholder (404 page)
  const searchButton = document.querySelector(".search-form button")
  const searchInput = document.querySelector(".search-form input")

  if (searchButton && searchInput) {
    searchButton.addEventListener("click", () => {
      const searchTerm = searchInput.value.trim()
      if (searchTerm) {
        // Placeholder - in real implementation, this would perform actual search
        alert("Zoekfunctionaliteit komt binnenkort beschikbaar. Zoekterm: " + searchTerm)
      }
    })

    searchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        searchButton.click()
      }
    })
  }
})
