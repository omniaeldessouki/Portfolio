// Contact form handling
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    // Simple validation
    if (!name || !email || !subject || !message) {
      showNotification("Please fill in all fields", "error");
      return;
    }

    if (!isValidEmail(email)) {
      showNotification("Please enter a valid email address", "error");
      return;
    }

    // Create mailto link
    const mailtoLink = `mailto:omniaeldessouki6@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    )}`;

    // Open email client
    window.location.href = mailtoLink;

    // Show success message
    showNotification("Opening your email client...", "success");

    // Reset form
    this.reset();
  });
}

// Email validation function
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // Style the notification
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;

  // Set background color based on type
  switch (type) {
    case "success":
      notification.style.backgroundColor = "#10b981";
      break;
    case "error":
      notification.style.backgroundColor = "#ef4444";
      break;
    case "warning":
      notification.style.backgroundColor = "#f59e0b";
      break;
    default:
      notification.style.backgroundColor = "#6366f1";
  }

  // Add to DOM
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remove after 5 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 5000);
}

// Typing animation for hero title
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";

  // Add typing class to prevent parallax during animation
  element.closest(".hero").classList.add("typing");

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      // Remove typing class when animation is complete
      element.closest(".hero").classList.remove("typing");
    }
  }

  type();
}

// Initialize typing animation when page loads
document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation toggle functionality
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", (e) => {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      }
    });
  }

  // Initialize career typewriter animation
  initializeCareerTypewriter();

  // Projects horizontal scroll functionality
  const projectsGrid = document.getElementById("projectsGrid");
  const scrollLeftBtn = document.getElementById("scrollLeft");
  const scrollRightBtn = document.getElementById("scrollRight");

  // Check if device is mobile
  const isMobile = window.innerWidth <= 768;

  if (projectsGrid) {
    // Enable touch scrolling on mobile
    if (isMobile) {
      projectsGrid.style.overflowX = "auto";
      projectsGrid.style.scrollBehavior = "smooth";
      projectsGrid.style.scrollSnapType = "x mandatory";

      // Add touch scroll indicators
      let isScrolling = false;
      projectsGrid.addEventListener("scroll", () => {
        if (!isScrolling) {
          isScrolling = true;
          requestAnimationFrame(() => {
            isScrolling = false;
          });
        }
      });
    }

    if (scrollLeftBtn && scrollRightBtn && !isMobile) {
      const scrollAmount = 400; // Amount to scroll each time

      // Left scroll button
      scrollLeftBtn.addEventListener("click", () => {
        projectsGrid.scrollBy({
          left: -scrollAmount,
          behavior: "smooth",
        });
      });

      // Right scroll button
      scrollRightBtn.addEventListener("click", () => {
        projectsGrid.scrollBy({
          left: scrollAmount,
          behavior: "smooth",
        });
      });

      // Update button visibility based on scroll position
      const updateButtonVisibility = () => {
        const isAtStart = projectsGrid.scrollLeft <= 0;
        const isAtEnd =
          projectsGrid.scrollLeft >=
          projectsGrid.scrollWidth - projectsGrid.clientWidth;

        scrollLeftBtn.style.opacity = isAtStart ? "0.5" : "1";
        scrollLeftBtn.style.pointerEvents = isAtStart ? "none" : "auto";

        scrollRightBtn.style.opacity = isAtEnd ? "0.5" : "1";
        scrollRightBtn.style.pointerEvents = isAtEnd ? "none" : "auto";
      };

      // Initial check
      updateButtonVisibility();

      // Update on scroll
      projectsGrid.addEventListener("scroll", updateButtonVisibility);

      // Update on window resize
      window.addEventListener("resize", () => {
        updateButtonVisibility();

        // Re-check if device is mobile after resize
        const isMobileAfterResize = window.innerWidth <= 768;
        if (isMobileAfterResize) {
          scrollLeftBtn.style.display = "none";
          scrollRightBtn.style.display = "none";
        } else {
          scrollLeftBtn.style.display = "flex";
          scrollRightBtn.style.display = "flex";
        }
      });
    }
  }
});

// Parallax effect for hero section - DISABLED
// window.addEventListener("scroll", () => {
//   const scrolled = window.pageYOffset;
//   const hero = document.querySelector(".hero");
//   if (hero) {
//     // Only apply parallax if not typing
//     if (!hero.classList.contains("typing")) {
//       hero.style.transform = `translateY(${scrolled * 0.3}px)`;
//     }
//   }
// });

// Counter animation for stats
function animateCounters() {
  const counters = document.querySelectorAll(".stat h3");

  counters.forEach((counter) => {
    const target = parseInt(counter.textContent);
    const increment = target / 50;
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.ceil(current) + "+";
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + "+";
      }
    };

    updateCounter();
  });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

const statsSection = document.querySelector(".about-stats");
if (statsSection) {
  statsObserver.observe(statsSection);
}

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";

  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);
});

// Add click effects to buttons
document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function (e) {
    // Create ripple effect
    const ripple = document.createElement("span");
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple animation CSS
const style = document.createElement("style");
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Career typewriter animation function
function initializeCareerTypewriter() {
  const careerTextEl = document.getElementById("career-text");
  const careers = ["Frontend ", "UI "];
  let careerIndex = 0;
  let characterIndex = 0;
  let isTypingForward = true; // true for typing forward, false for typing backward

  updateText();

  function updateText() {
    if (isTypingForward) {
      // Typing forward (F → R → O → N → T → E → N → D)
      careerTextEl.innerHTML = careers[careerIndex].slice(0, characterIndex);
      characterIndex++;

      if (characterIndex === careers[careerIndex].length - 0) {
        // Stop before the last character (D in Frontend, X in UI/UX), immediately start typing backward
        characterIndex = careers[careerIndex].length - 0; // Start from second to last character
        isTypingForward = false;
        setTimeout(updateText, 300); // Continue with backward typing
      } else {
        setTimeout(updateText, 300);
      }
    } else {
      // Typing backward (D → N → E → T → N → O → R → F)
      characterIndex--;
      careerTextEl.innerHTML = careers[careerIndex].slice(0, characterIndex);

      if (characterIndex === 0) {
        // Stop before completely erasing, immediately switch to next career
        careerIndex = (careerIndex + 1) % careers.length;
        characterIndex = 1; // Start from second character
        isTypingForward = true;
        setTimeout(updateText, 300); // Continue immediately with next career
      } else {
        setTimeout(updateText, 300);
      }
    }
  }
}
