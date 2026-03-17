// Main JavaScript for Projectburo Zo! static site
;(() => {
  // DOM elements
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const mobileMenu = document.querySelector(".nav-mobile")
  const backToTopButton = document.querySelector(".back-to-top")
  const hamburger = document.querySelector(".hamburger")

  // Mobile menu functionality
  function initMobileMenu() {
    if (!mobileMenuToggle || !mobileMenu) return

    mobileMenuToggle.addEventListener("click", () => {
      const isExpanded = mobileMenuToggle.getAttribute("aria-expanded") === "true"
      const newState = !isExpanded

      // Toggle aria-expanded
      mobileMenuToggle.setAttribute("aria-expanded", newState)

      // Toggle menu visibility
      mobileMenu.classList.toggle("active", newState)

      // Update screen reader text
      const srText = mobileMenuToggle.querySelector(".sr-only")
      if (srText) {
        srText.textContent = newState ? "Menu sluiten" : "Menu openen"
      }

      // Animate hamburger
      if (hamburger) {
        hamburger.style.transform = newState ? "rotate(45deg)" : "rotate(0deg)"
        hamburger.style.backgroundColor = newState ? "transparent" : ""
      }
    })

    // Close mobile menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll(".nav-link-mobile")
    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuToggle.setAttribute("aria-expanded", "false")
        mobileMenu.classList.remove("active")

        const srText = mobileMenuToggle.querySelector(".sr-only")
        if (srText) {
          srText.textContent = "Menu openen"
        }

        if (hamburger) {
          hamburger.style.transform = "rotate(0deg)"
          hamburger.style.backgroundColor = ""
        }
      })
    })

    // Close mobile menu when clicking outside
    document.addEventListener("click", (event) => {
      if (!mobileMenuToggle.contains(event.target) && !mobileMenu.contains(event.target)) {
        mobileMenuToggle.setAttribute("aria-expanded", "false")
        mobileMenu.classList.remove("active")

        const srText = mobileMenuToggle.querySelector(".sr-only")
        if (srText) {
          srText.textContent = "Menu openen"
        }

        if (hamburger) {
          hamburger.style.transform = "rotate(0deg)"
          hamburger.style.backgroundColor = ""
        }
      }
    })

    // Close mobile menu on escape key
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("active")) {
        mobileMenuToggle.setAttribute("aria-expanded", "false")
        mobileMenu.classList.remove("active")
        mobileMenuToggle.focus()

        const srText = mobileMenuToggle.querySelector(".sr-only")
        if (srText) {
          srText.textContent = "Menu openen"
        }

        if (hamburger) {
          hamburger.style.transform = "rotate(0deg)"
          hamburger.style.backgroundColor = ""
        }
      }
    })
  }

  // Back to top functionality
  function initBackToTop() {
    if (!backToTopButton) return

    // Show/hide back to top button based on scroll position
    function toggleBackToTop() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const shouldShow = scrollTop > 300

      backToTopButton.classList.toggle("visible", shouldShow)
    }

    // Smooth scroll to top
    backToTopButton.addEventListener("click", (event) => {
      event.preventDefault()

      // Check if user prefers reduced motion
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (prefersReducedMotion) {
        // Jump to top immediately
        window.scrollTo(0, 0)
      } else {
        // Smooth scroll to top
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }

      // Focus on the top element for screen readers
      const topElement = document.getElementById("top")
      if (topElement) {
        topElement.focus()
      }
    })

    // Listen for scroll events
    let ticking = false
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          toggleBackToTop()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })

    // Initial check
    toggleBackToTop()
  }

  // Form handling
  function initForms() {
    const forms = document.querySelectorAll("form")

    forms.forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault()

        // Basic form validation
        const requiredFields = form.querySelectorAll("[required]")
        let isValid = true

        requiredFields.forEach((field) => {
          if (!field.value.trim()) {
            isValid = false
            field.focus()
            return
          }
        })

        if (isValid) {
          // In a real implementation, you would send the form data to a server
          alert("Bedankt voor uw bericht! We nemen zo snel mogelijk contact met u op.")
          form.reset()
        }
      })
    })
  }

  // Keyboard navigation improvements
  function initKeyboardNavigation() {
    // Skip link functionality
    const skipLink = document.querySelector(".skip-link")
    if (skipLink) {
      skipLink.addEventListener("click", (event) => {
        event.preventDefault()
        const target = document.querySelector(skipLink.getAttribute("href"))
        if (target) {
          target.focus()
          target.scrollIntoView({ behavior: "smooth" })
        }
      })
    }

    // Improve focus management for navigation
    const navLinks = document.querySelectorAll(".nav-link, .nav-link-mobile")
    navLinks.forEach((link) => {
      link.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          link.click()
        }
      })
    })
  }

  // Performance optimization: Lazy loading for images
  function initLazyLoading() {
    if ("IntersectionObserver" in window) {
      const images = document.querySelectorAll("img[data-src]")

      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const img = entry.target
            img.src = img.dataset.src
            img.removeAttribute("data-src")
            observer.unobserve(img)
          }
        })
      })

      images.forEach((img) => imageObserver.observe(img))
    }
  }

  // Analytics helper (for Plausible)
  function trackEvent(eventName, props = {}) {
    if (window.plausible) {
      window.plausible(eventName, { props })
    }
  }

  // Track important interactions
  function initAnalytics() {
    // Track CTA clicks
    const ctaButtons = document.querySelectorAll(".btn-primary")
    ctaButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const buttonText = button.textContent.trim()
        trackEvent("CTA Click", { button: buttonText })
      })
    })

    // Track phone number clicks
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]')
    phoneLinks.forEach((link) => {
      link.addEventListener("click", () => {
        trackEvent("Phone Click")
      })
    })

    // Track email clicks
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]')
    emailLinks.forEach((link) => {
      link.addEventListener("click", () => {
        trackEvent("Email Click")
      })
    })
  }

  // Error handling
  function initErrorHandling() {
    window.addEventListener("error", (event) => {
      console.error("JavaScript error:", event.error)
      // In production, you might want to send this to an error tracking service
    })
  }

  // Initialize all functionality when DOM is ready
  function init() {
    initMobileMenu()
    initBackToTop()
    initForms()
    initKeyboardNavigation()
    initLazyLoading()
    initAnalytics()
    initErrorHandling()

    // Add loaded class to body for CSS animations
    document.body.classList.add("loaded")

    console.log("Projectburo Zo! website initialized successfully")
  }

  // Wait for DOM to be ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init)
  } else {
    init()
  }

  // Expose some functions globally for potential external use
  window.ProjectburoZO = {
    trackEvent: trackEvent,
  }
})()
