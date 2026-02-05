// =============== TEXT CLICK HIGHLIGHT ==================

document.querySelectorAll('p, li, h2, h3').forEach(el => {
  el.addEventListener('click', () => {
      el.style.color = "#f07f26";
      el.style.transition = "0.2s";
  });
});

// =============== LOGIN FORM CHECK =====================

const loginForm = document.querySelector('.auth-form');
if (loginForm && document.title.includes("Login")) {
  loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const email = loginForm.querySelector('input[type="email"]').value;
      const password = loginForm.querySelector('input[type="password"]').value;

      if (email === "" || password === "") {
          alert("Fill all fields");
          return;
      }

      // Placeholder - in future connect backend
      alert("Login Successful!");
      location.href = "dashboard.html";
  });
}

// =============== SIGNUP FORM CHECK =====================

if (loginForm && document.title.includes("Sign Up")) {
  loginForm.addEventListener('submit', e => {
      e.preventDefault();
      alert("Account Created! Redirecting to Login...");
      location.href = "login.html";
  });
}

// =============== CONTACT FORM HANDLER ==================

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
      e.preventDefault();
      alert("Message Sent! Our team will contact you soon.");
  });
}

// =============== SMOOTH SCROLL (OPTIONAL) ==============

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
      e.preventDefault();
      const section = document.querySelector(this.getAttribute('href'));
      if (section) section.scrollIntoView({ behavior: 'smooth' });
  });
});

// =============== SCROLL TO TOP BUTTON ==================

let toTopBtn = document.createElement("button");
toTopBtn.innerText = "↑ Top";
toTopBtn.style.position = "fixed";
toTopBtn.style.bottom = "20px";
toTopBtn.style.right = "20px";
toTopBtn.style.padding = "8px 12px";
toTopBtn.style.border = "none";
toTopBtn.style.background = "#f07f26";
toTopBtn.style.color = "#000";
toTopBtn.style.borderRadius = "6px";
toTopBtn.style.cursor = "pointer";
toTopBtn.style.display = "none";
document.body.appendChild(toTopBtn);

window.addEventListener('scroll', () => {
  toTopBtn.style.display = window.scrollY > 200 ? "block" : "none";
});

toTopBtn.onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// =============== DASHBOARD GREETING ====================

if (document.title.includes("Dashboard")) {
  const heroTitle = document.querySelector('.hero-content h1');
  if (heroTitle) heroTitle.innerText = "Welcome Back, Climber!";
}

// =============== FUTURE FEATURE PLACEHOLDERS ===========

// Booking System Placeholder
function bookSession(sessionId) {
  alert("Session booked: " + sessionId);
}

// Reward Points Placeholder
function addPoints(points) {
  console.log("Points added:", points);
}

// Progress Tracking Placeholder
function updateProgress(route, level) {
  console.log(`Completed: ${route} | Level: ${level}`);
}
