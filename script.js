// ===== 1. Event Data =====
const eventsData = [
  {
    id: "code-dragon",
    title: "Code of the Dragon",
    category: "technical",
    prize: "₹25,000 Pool",
    time: "Day 1 • 11:00 AM",
    venue: "CSE Innovation Lab",
    desc: "A high-intensity algorithmic & hackathon sprint. Bring your team and build innovative solutions."
  },
  {
    id: "crimson-beats",
    title: "Crimson Beats (Group Dance)",
    category: "cultural",
    prize: "₹20,000 Pool",
    time: "Day 2 • 05:30 PM",
    venue: "Open Air Stage",
    desc: "Set the stage on fire with synchronized choreography, energy, and dragon-inspired themes."
  },
  {
    id: "jade-bot",
    title: "Jade Bot Robo-Wars",
    category: "technical",
    prize: "₹30,000 Pool",
    time: "Day 2 • 10:00 AM",
    venue: "Mechanical Arena",
    desc: "Design, wire, and battle custom bots in the ultimate knockout arena."
  },
  {
    id: "valorant-showdown",
    title: "Red Dragon Esports",
    category: "gaming",
    prize: "₹18,000 Pool",
    time: "Day 2 • 10:30 AM",
    venue: "Student Activity Center",
    desc: "5v5 tactical shooter tournament. Fast reflexes and sharp comms win the trophy."
  },
  {
    id: "lantern-lens",
    title: "Lantern & Lens Photography",
    category: "cultural",
    prize: "₹10,000 Pool",
    time: "Both Days",
    venue: "Campus Wide",
    desc: "Capture the vibrant reds, whites, and unforgettable moments of Supragna."
  },
  {
    id: "imperial-chess",
    title: "Imperial Blitz Chess",
    category: "gaming",
    prize: "₹8,000 Pool",
    time: "Day 1 • 02:00 PM",
    venue: "Central Library Hall",
    desc: "Rapid-fire 5-minute blitz matches testing strategy under pressure."
  }
];

// ===== 2. Render Events & Populate Dropdown =====
const eventsGrid = document.getElementById("eventsGrid");
const regEventSelect = document.getElementById("regEvent");

function renderEvents(filter = "all") {
  const filtered = filter === "all"
    ? eventsData
    : eventsData.filter(e => e.category === filter);

  eventsGrid.innerHTML = filtered.map(ev => `
    <article class="event-card">
      <div>
        <div class="event-meta">
          <span class="event-tag">${ev.category}</span>
          <span class="event-prize">${ev.prize}</span>
        </div>
        <h3>${ev.title}</h3>
        <p>${ev.desc}</p>
        <div class="event-info">📅 ${ev.time} &nbsp;|&nbsp; 📍 ${ev.venue}</div>
      </div>
      <button class="btn btn-primary btn-full" onclick="openRegisterModal('${ev.title}')">
        Register for Event
      </button>
    </article>
  `).join("");
}

function populateEventDropdown() {
  const options = ["All-Access Fest Pass", ...eventsData.map(e => e.title)];
  regEventSelect.innerHTML = options.map(opt => `<option value="${opt}">${opt}</option>`).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderEvents(btn.dataset.filter);
  });
});

// ===== 3. Countdown Timer (Set to 30 days from today) =====
const eventDate = new Date();
eventDate.setDate(eventDate.getDate() + 30);

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate.getTime() - now;

  if (distance <= 0) return;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ===== 4. Mobile Menu =====
document.getElementById("mobileToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("active");
});

// ===== 5. Modal Helpers =====
function openModal(id) {
  document.getElementById(id).classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function switchModal(closeId, openId) {
  closeModal(closeId);
  openModal(openId);
}

function openRegisterModal(eventName) {
  populateEventDropdown();
  if (eventName) regEventSelect.value = eventName;

  const currentUser = getCurrentUser();
  if (currentUser) {
    document.getElementById("regName").value = currentUser.name;
    document.getElementById("regEmail").value = currentUser.email;
  }
  openModal("registerModal");
}

window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("open");
  }
});

// ===== 6. Toast Notification =====
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3200);
}

// ===== 7. Auth (localStorage demo) =====
function getUsers() {
  return JSON.parse(localStorage.getItem("supragna_users") || "[]");
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem("supragna_current_user") || "null");
}

function updateAuthUI() {
  const authArea = document.getElementById("authArea");
  const user = getCurrentUser();

  if (user) {
    authArea.innerHTML = `
      <button class="btn btn-outline" onclick="openPassesModal()">My Passes</button>
      <button class="btn btn-primary" onclick="logout()">Hi, ${user.name.split(" ")[0]} (Logout)</button>
    `;
  } else {
    authArea.innerHTML = `
      <button class="btn btn-outline" onclick="openModal('loginModal')">Login</button>
      <button class="btn btn-primary" onclick="openModal('signupModal')">Sign Up</button>
    `;
  }
}

document.getElementById("signupForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("suName").value.trim();
  const email = document.getElementById("suEmail").value.trim().toLowerCase();
  const roll = document.getElementById("suRoll").value.trim();
  const password = document.getElementById("suPassword").value;

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    showToast("An account with this email already exists.");
    return;
  }

  const newUser = { name, email, roll, password };
  users.push(newUser);
  localStorage.setItem("supragna_users", JSON.stringify(users));
  localStorage.setItem("supragna_current_user", JSON.stringify(newUser));

  e.target.reset();
  closeModal("signupModal");
  updateAuthUI();
  showToast(`Welcome to Supragna, ${name}!`);
});

document.getElementById("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("liEmail").value.trim().toLowerCase();
  const password = document.getElementById("liPassword").value;

  const user = getUsers().find(u => u.email === email && u.password === password);
  if (!user) {
    showToast("Invalid email or password.");
    return;
  }

  localStorage.setItem("supragna_current_user", JSON.stringify(user));
  e.target.reset();
  closeModal("loginModal");
  updateAuthUI();
  showToast(`Logged in as ${user.name}`);
});

function logout() {
  localStorage.removeItem("supragna_current_user");
  updateAuthUI();
  showToast("Logged out successfully.");
}

// ===== 8. Event Registration & Digital Passes =====
function getRegistrations() {
  return JSON.parse(localStorage.getItem("supragna_registrations") || "[]");
}

document.getElementById("registerForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const passId = "SUP-" + Math.floor(100000 + Math.random() * 900000);
  const reg = {
    passId,
    event: document.getElementById("regEvent").value,
    name: document.getElementById("regName").value.trim(),
    email: document.getElementById("regEmail").value.trim().toLowerCase(),
    phone: document.getElementById("regPhone").value.trim(),
    college: document.getElementById("regCollege").value.trim()
  };

  const regs = getRegistrations();
  regs.push(reg);
  localStorage.setItem("supragna_registrations", JSON.stringify(regs));

  e.target.reset();
  closeModal("registerModal");
  showToast(`Registered! Pass ID: ${passId}`);
});

function openPassesModal() {
  const user = getCurrentUser();
  const passesList = document.getElementById("passesList");
  const allRegs = getRegistrations();
  const userRegs = user ? allRegs.filter(r => r.email === user.email) : allRegs;

  if (userRegs.length === 0) {
    passesList.innerHTML = `<p style="color:var(--text-muted);">No passes yet. Register for an event to get started!</p>`;
  } else {
    passesList.innerHTML = userRegs.map(r => `
      <div class="pass-card">
        <strong>${r.event}</strong>
        <div>${r.name} • ${r.college}</div>
        <span class="pass-id">${r.passId}</span>
      </div>
    `).join("");
  }
  openModal("passesModal");
}

// ===== Init =====
renderEvents();
populateEventDropdown();
updateAuthUI();
