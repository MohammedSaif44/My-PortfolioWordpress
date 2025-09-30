// Smooth scrolling for navigation links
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

// Active navigation link on scroll
const sections = document.querySelectorAll("section")
const navLinks = document.querySelectorAll(".nav-link")

window.addEventListener("scroll", () => {
  let current = ""

  sections.forEach((section) => {
    const sectionTop = section.offsetTop
    const sectionHeight = section.clientHeight
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id")
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.15, // Slightly higher threshold for better mobile visibility
  rootMargin: "0px 0px -50px 0px", // Reduced margin for mobile screens
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible")
      // Optional: unobserve after animation to improve performance
      // observer.unobserve(entry.target);
    }
  })
}, observerOptions)

// Observe all project cards
document.querySelectorAll(".project-card").forEach((card) => {
  observer.observe(card)
})

// Observe about section
document.querySelectorAll(".about-text").forEach((text) => {
  observer.observe(text)
})

document.querySelectorAll(".feature-item").forEach((item) => {
  observer.observe(item)
})

// Observe detail cards in about section
document.querySelectorAll(".detail-card").forEach((card) => {
  observer.observe(card)
})

document.querySelectorAll(".skill-card").forEach((card) => {
  observer.observe(card)
})

// Observe contact section
document.querySelectorAll(".contact-content").forEach((content) => {
  observer.observe(content)
})

function createStars() {
  const bg = document.querySelector(".animated-bg")
  const starCount = 200

  // Create regular stars
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("div")
    star.className = "star"

    // Random size
    const sizes = ["small", "medium", "large"]
    const randomSize = sizes[Math.floor(Math.random() * sizes.length)]
    star.classList.add(randomSize)

    // Random position
    star.style.left = Math.random() * 100 + "%"
    star.style.top = Math.random() * 100 + "%"

    // Random animation delay
    star.style.animationDelay = Math.random() * 3 + "s"
    star.style.animationDuration = Math.random() * 3 + 2 + "s"

    bg.appendChild(star)
  }

  // Create shooting stars
  setInterval(() => {
    const shootingStar = document.createElement("div")
    shootingStar.className = "shooting-star"

    // Random starting position (top right area)
    shootingStar.style.left = Math.random() * 50 + 50 + "%"
    shootingStar.style.top = Math.random() * 30 + "%"

    bg.appendChild(shootingStar)

    // Remove after animation
    setTimeout(() => {
      shootingStar.remove()
    }, 3000)
  }, 4000)
}

// Initialize stars on page load
window.addEventListener("load", () => {
  createStars()
  document.body.style.opacity = "1"
})

// Add hover effect to skill tags
document.querySelectorAll(".skill-tag").forEach((tag) => {
  tag.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-2px) scale(1.05)"
  })

  tag.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0) scale(1)"
  })
})

// Animate project cards on hover
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transform = "translateY(-10px)"
  })

  card.addEventListener("mouseleave", function () {
    this.style.transform = "translateY(0)"
  })
})

// Add stagger animation to project cards
const projectCards = document.querySelectorAll(".project-card")
projectCards.forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.1}s`
})

// Typing effect for hero title (optional enhancement)
const heroTitle = document.querySelector(".hero-title")
if (heroTitle) {
  heroTitle.style.opacity = "1"
}

// Add ripple effect to buttons
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    const ripple = document.createElement("span")
    const rect = this.getBoundingClientRect()
    const size = Math.max(rect.width, rect.height)
    const x = e.clientX - rect.left - size / 2
    const y = e.clientY - rect.top - size / 2

    ripple.style.width = ripple.style.height = size + "px"
    ripple.style.left = x + "px"
    ripple.style.top = y + "px"
    ripple.classList.add("ripple")

    this.appendChild(ripple)

    setTimeout(() => {
      ripple.remove()
    }, 600)
  })
})

// Smooth reveal animation on page load
window.addEventListener("load", () => {
  document.body.style.opacity = "1"
})

// Add mouse move parallax effect to hero image
const heroImageWrapper = document.querySelector(".hero-image-wrapper")
if (heroImageWrapper) {
  document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20
    const y = (e.clientY / window.innerHeight - 0.5) * 20
    heroImageWrapper.style.transform = `translate(${x}px, ${y}px)`
  })
}

// Add scroll progress indicator
const scrollProgress = document.createElement("div")
scrollProgress.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
    z-index: 9999;
    transition: width 0.1s ease;
`
document.body.appendChild(scrollProgress)

window.addEventListener("scroll", () => {
  const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight
  const scrolled = (window.pageYOffset / windowHeight) * 100
  scrollProgress.style.width = scrolled + "%"
})

window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const nebulas = document.querySelectorAll(".nebula")

  nebulas.forEach((nebula, index) => {
    const speed = (index + 1) * 0.03
    nebula.style.transform = `translateY(${scrolled * speed}px)`
  })
})
