const API_BASE = "http://localhost:8080/api";

// ---------- helpers ----------
function getToken() {
  return localStorage.getItem("token");
}

function setToken(token) {
  localStorage.setItem("token", token);
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login";
}

// ---------- AUTH ----------
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API_BASE}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (res.ok) {
      setToken(data.token);
      window.location.href = "/dashboard";
    } else {
      alert(data.message || "Login failed");
    }
  });
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API_BASE}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registered successfully. Please login.");
      window.location.href = "/login";
    } else {
      alert(data.message || "Registration failed");
    }
  });
}

// ---------- DASHBOARD ----------
async function loadBalance() {
  const res = await fetch(`${API_BASE}/wallet/history/sent`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  if (res.status === 401) logout();

  // balance already stored in backend, so re-fetch user via add-money trick
}

async function addMoney() {
  const amount = document.getElementById("amount").value;

  const res = await fetch(`${API_BASE}/wallet/add-money`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify({ amount })
  });

  const data = await res.json();

  if (res.ok) {
    document.getElementById("balance").innerText = data.balance;
  } else {
    alert(data.message || "Failed to add money");
  }
}

// ---------- TRANSFER ----------
async function transferMoney() {
  const receiverEmail = document.getElementById("receiverEmail").value;
  const amount = document.getElementById("amount").value;

  const res = await fetch(`${API_BASE}/wallet/transfer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify({ receiverEmail, amount })
  });

  const data = await res.json();

  if (res.ok) {
    alert("Transfer successful");
    window.location.href = "/history";
  } else {
    alert(data.message || "Transfer failed");
  }
}

// ---------- HISTORY ----------
async function loadHistory() {
  const res = await fetch(`${API_BASE}/wallet/history/sent`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  if (!res.ok) return;

  const sent = await res.json();

  const res2 = await fetch(`${API_BASE}/wallet/history/received`, {
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  const received = await res2.json();

  const all = [...sent, ...received].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  const tbody = document.getElementById("historyBody");
  if (!tbody) return;

  tbody.innerHTML = "";

  all.forEach(tx => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${tx.type}</td>
      <td>₹ ${tx.amount}</td>
      <td>${tx.type === "DEBIT" ? tx.receiver.email : tx.sender.email}</td>
      <td>${new Date(tx.createdAt).toLocaleString()}</td>
    `;
    tbody.appendChild(row);
  });
}

// auto-load history
if (document.getElementById("historyBody")) {
  loadHistory();
}
