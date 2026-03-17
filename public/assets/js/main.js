// Projectburo Zo! Static Export JavaScript
document.addEventListener("DOMContentLoaded", () => {
  const mobileToggle = document.querySelector(".mobile-menu-toggle")
  const mobileMenu = document.querySelector(".mobile-menu")

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      const isOpen = mobileMenu.style.display === "block"
      mobileMenu.style.display = isOpen ? "none" : "block"
      mobileToggle.setAttribute("aria-expanded", !isOpen)
    })
  }

  const currentPath = window.location.pathname
  const navLinks = document.querySelectorAll(".nav-menu a, .mobile-menu a")

  navLinks.forEach((link) => {
    if (
      link.getAttribute("href") === currentPath ||
      (currentPath === "/" && link.getAttribute("href") === "/index.html")
    ) {
      link.classList.add("active")
      link.setAttribute("aria-current", "page")
    }
  })

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
})
