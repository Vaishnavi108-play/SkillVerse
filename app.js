// Initial Mock State
let exchanges = [
  { user: "Alex R.", skill: "Python for Beginners", type: "Teaching" },
  { user: "Maya T.", skill: "UX & Accessibility Design", type: "Learning" }
];

let feedbackList = [
  { peer: "Maya T.", category: "🌟 Clarity & Patience", msg: "Explained calm UI color palettes step-by-step!" },
  { peer: "Jordan K.", category: "💡 Creative Solution", msg: "Helped me structure my portfolio without stress." }
];

let myProjects = [];

// Initialize on load
window.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("calm_mode") === "enabled") {
    document.body.classList.add("calm-mode");
  }
  renderExchanges();
  renderFeedback();
  checkLoggedUser();
});

// Toggle Calm Mode
function toggleCalmMode() {
  document.body.classList.toggle("calm-mode");
  const isCalm = document.body.classList.contains("calm-mode");
  localStorage.setItem("calm_mode", isCalm ? "enabled" : "disabled");
}

function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Modal Control
function openAuthModal(tab = "signin") {
  document.getElementById("auth-modal").classList.remove("hidden");
  switchTab(tab);
}

function closeAuthModal() {
  document.getElementById("auth-modal").classList.add("hidden");
}

function closeAuthModalOnBg(e) {
  if (e.target.id === "auth-modal") {
    closeAuthModal();
  }
}

function switchTab(tab) {
  const signinForm = document.getElementById("signin-form");
  const signupForm = document.getElementById("signup-form");
  const tabSignin = document.getElementById("tab-signin");
  const tabSignup = document.getElementById("tab-signup");
  const alertBox = document.getElementById("alert-box");

  alertBox.className = "alert-box";

  if (tab === "signin") {
    signinForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
    tabSignin.classList.add("active");
    tabSignup.classList.remove("active");
  } else {
    signinForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
    tabSignin.classList.remove("active");
    tabSignup.classList.add("active");
  }
}

function showAlert(message, type) {
  const alertBox = document.getElementById("alert-box");
  alertBox.innerText = message;
  alertBox.className = `alert-box ${type}`;
}

// Sign Up Handler
function handleSignUp(event) {
  event.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;

  const users = JSON.parse(localStorage.getItem("skillverse_users")) || [];
  if (users.find((u) => u.email === email)) {
    showAlert("An account with this email already exists.", "error");
    return;
  }

  const newUser = { name, email, password };
  users.push(newUser);
  localStorage.setItem("skillverse_users", JSON.stringify(users));

  showAlert("Account created! Logging in...", "success");
  setTimeout(() => {
    loginUserSession(newUser);
  }, 1000);
}

// Sign In Handler
function handleSignIn(event) {
  event.preventDefault();
  const email = document.getElementById("signin-email").value.trim().toLowerCase();
  const password = document.getElementById("signin-password").value;

  const users = JSON.parse(localStorage.getItem("skillverse_users")) || [];
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    showAlert("Invalid email or password.", "error");
    return;
  }

  loginUserSession(user);
}

function loginUserSession(user) {
  localStorage.setItem("skillverse_active_user", JSON.stringify(user));
  checkLoggedUser();
  showAlert("Welcome back!", "success");
}

function checkLoggedUser() {
  const activeUser = JSON.parse(localStorage.getItem("skillverse_active_user"));
  const authNavBtn = document.getElementById("auth-nav-btn");
  if (activeUser) {
    authNavBtn.innerText = `👤 ${activeUser.name.split(" ")[0]}`;
    document.getElementById("auth-container").classList.add("hidden");
    document.getElementById("dashboard-container").classList.remove("hidden");
    document.getElementById("welcome-user").innerText = `Welcome, ${activeUser.name}!`;
    document.getElementById("user-email-display").innerText = activeUser.email;
    renderProjects();
  } else {
    authNavBtn.innerText = "Sign In";
    document.getElementById("auth-container").classList.remove("hidden");
    document.getElementById("dashboard-container").classList.add("hidden");
  }
}

function handleLogout() {
  localStorage.removeItem("skillverse_active_user");
  checkLoggedUser();
  closeAuthModal();
}

// Skill Exchange Feature
function handleNewSkillExchange(e) {
  e.preventDefault();
  const skill = document.getElementById("exchange-skill").value.trim();
  const type = document.getElementById("exchange-type").value;
  const activeUser = JSON.parse(localStorage.getItem("skillverse_active_user"));
  const name = activeUser ? activeUser.name : "Guest Learner";

  exchanges.unshift({ user: name, skill, type });
  document.getElementById("exchange-skill").value = "";
  renderExchanges();
  addStars(15);
}

function renderExchanges() {
  const list = document.getElementById("exchange-list");
  list.innerHTML = exchanges
    .map(
      (item) => `
      <div class="exchange-card">
        <div>
          <strong>${item.skill}</strong>
          <span style="font-size:0.8rem; color:var(--text-muted);"> by ${item.user}</span>
        </div>
        <span class="badge">${item.type}</span>
      </div>`
    )
    .join("");
}

// Portfolio Projects Feature
function handleAddProject(e) {
  e.preventDefault();
  const title = document.getElementById("proj-title").value.trim();
  const desc = document.getElementById("proj-desc").value.trim();

  myProjects.push({ title, desc });
  document.getElementById("proj-title").value = "";
  document.getElementById("proj-desc").value = "";
  renderProjects();
  addStars(25);
}

function renderProjects() {
  const list = document.getElementById("my-projects-list");
  if (myProjects.length === 0) {
    list.innerHTML = `<p style="font-size:0.75rem; color:var(--text-muted);">No projects added yet.</p>`;
    return;
  }
  list.innerHTML = myProjects
    .map((p) => `<div class="project-chip"><strong>${p.title}</strong>: ${p.desc}</div>`)
    .join("");
}

// Feedback Feature
function handleFeedbackSubmit(e) {
  e.preventDefault();
  const peer = document.getElementById("feedback-peer").value.trim();
  const category = document.getElementById("feedback-category").value;
  const msg = document.getElementById("feedback-msg").value.trim();

  feedbackList.unshift({ peer, category, msg });
  document.getElementById("feedback-peer").value = "";
  document.getElementById("feedback-msg").value = "";
  renderFeedback();
  addStars(10);
}

function renderFeedback() {
  const feed = document.getElementById("feedback-feed");
  feed.innerHTML = feedbackList
    .map(
      (f) => `
      <div class="feedback-item">
        <div style="font-size:0.8rem; font-weight:700;">To: ${f.peer} | ${f.category}</div>
        <p style="font-size:0.85rem; margin-top:4px;">"${f.msg}"</p>
      </div>`
    )
    .join("");
}

// Gamification Stars & Certificate
function addStars(count) {
  let starsEl = document.getElementById("user-stars");
  let currentStars = parseInt(starsEl.innerText, 10) + count;
  starsEl.innerText = currentStars;

  if (currentStars >= 200) {
    const badge = document.getElementById("mastery-badge");
    if (badge && badge.classList.contains("locked")) {
      badge.classList.remove("locked");
      badge.classList.add("unlocked");
      document.getElementById("user-badges-count").innerText = "4";
    }
  }
}

function claimCertificate() {
  alert("📜 Certificate of Achievement generated for your active contributions to SkillVerse!");
}

function savePrivacySettings() {
  const settings = {
    portfolio: document.getElementById("priv-portfolio").checked,
    messages: document.getElementById("priv-messages").checked,
    alerts: document.getElementById("priv-alerts").checked
  };
  localStorage.setItem("skillverse_privacy", JSON.stringify(settings));
}
// Mobile Menu Toggle
function toggleMobileMenu() {
  const menu = document.getElementById('nav-menu');
  menu.classList.toggle('open');
}

function closeMobileMenu() {
  const menu = document.getElementById('nav-menu');
  if (menu) {
    menu.classList.remove('open');
  }
}