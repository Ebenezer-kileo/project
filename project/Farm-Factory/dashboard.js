// 🌿 Factory-to-Farmers Dashboard (Premium Edition)
// Full working version with localStorage persistence & realistic behaviour

// ===== INITIAL SETUP =====
const params = new URLSearchParams(window.location.search);
const role = params.get("role") || "Farmer";
const welcomeText = document.getElementById("welcomeText");
const menu = document.getElementById("menu");
const content = document.getElementById("contentArea");

welcomeText.textContent = `Welcome, ${role}`;

// Local Storage Keys
const STORAGE_KEYS = {
  produce: "f2f_produce",
  messages: "f2f_messages",
  role: "f2f_role"
};

// Save current role for persistence
localStorage.setItem(STORAGE_KEYS.role, role);

// ===== DASHBOARD MENU =====
const features = {
  Farmer: [
    { name: "My Produce", action: showMyProduce },
    { name: "Factory Requests", action: showFactoryRequests },
    { name: "Messages", action: showMessages }
  ],
  Factory: [
    { name: "My Requests", action: showRequests },
    { name: "Available Farmers", action: showFarmers },
    { name: "Messages", action: showMessages }
  ],
  Admin: [
    { name: "User Management", action: showUsers },
    { name: "Reports", action: showReports },
    { name: "System Settings", action: showSettings }
  ]
};

// Render Sidebar Menu
features[role].forEach(f => {
  const link = document.createElement("a");
  link.textContent = f.name;
  link.href = "#";
  link.onclick = (e) => {
    e.preventDefault();
    document.querySelectorAll(".sidebar a").forEach(a => a.classList.remove("active"));
    link.classList.add("active");
    f.action();
  };
  menu.appendChild(link);
});

// Load default section
features[role][0].action();


// ===== FARMER SECTION =====
function showMyProduce() {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.produce)) || [];
  content.innerHTML = `
    <div class="card">
      <h2>My Produce</h2>
      <input type="text" id="produceName" placeholder="Crop name">
      <input type="number" id="produceQty" placeholder="Quantity (kg)">
      <button class="btn" id="addProduceBtn">Add Produce</button>
    </div>
    <div class="card">
      <h2>Current Listings</h2>
      <table id="produceTable" width="100%">
        <thead>
          <tr><th>Crop</th><th>Quantity</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${stored.map(p => `<tr><td>${p.name}</td><td>${p.qty}</td><td>Active</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;

  const addBtn = document.getElementById("addProduceBtn");
  const tableBody = document.querySelector("#produceTable tbody");

  addBtn.addEventListener("click", () => {
    const name = document.getElementById("produceName").value.trim();
    const qty = document.getElementById("produceQty").value.trim();
    if (!name || !qty) return alert("Please fill in both fields.");

    const newItem = { name, qty };
    stored.push(newItem);
    localStorage.setItem(STORAGE_KEYS.produce, JSON.stringify(stored));

    const newRow = document.createElement("tr");
    newRow.innerHTML = `<td>${name}</td><td>${qty}</td><td>Active</td>`;
    tableBody.appendChild(newRow);

    document.getElementById("produceName").value = "";
    document.getElementById("produceQty").value = "";
  });
}


// ===== FACTORY REQUESTS =====
function showFactoryRequests() {
  content.innerHTML = `
    <div class="card">
      <h2>Active Factory Requests</h2>
      <table width="100%">
        <tr><th>Factory</th><th>Material</th><th>Quantity</th><th>Action</th></tr>
        <tr><td>SunOil Ltd</td><td>Sunflower Seeds</td><td>5000kg</td>
        <td><button class="btn">Contact</button></td></tr>
        <tr><td>GrainPro</td><td>Maize</td><td>8000kg</td>
        <td><button class="btn">Contact</button></td></tr>
      </table>
    </div>`;
}


// ===== CHAT / MESSAGES =====
function showMessages() {
  const chatKey = "f2f_shared_chat"; // Shared chat between Farmer & Factory
  const chatHistory = JSON.parse(localStorage.getItem(chatKey)) || [];

  content.innerHTML = `
    <div class="card chat-container">
      <h2>Messages</h2>
      <div id="chatWindow" class="chat-window">
        ${chatHistory.map(m =>
          `<div class="chat-bubble ${m.sender === role ? 'mine' : 'theirs'}">${m.sender}: ${m.text}</div>`
        ).join("")}
      </div>
      <div class="chat-input-area">
        <input type="text" id="chatInput" placeholder="Type your message..." />
        <button class="btn" id="sendMsgBtn">Send</button>
      </div>
    </div>
  `;

  const chatWindow = document.getElementById("chatWindow");
  const chatInput = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendMsgBtn");

  // Send a new message
  sendBtn.addEventListener("click", sendMessage);
  chatInput.addEventListener("keypress", e => e.key === "Enter" && sendMessage());

  function renderMessages() {
    const data = JSON.parse(localStorage.getItem(chatKey)) || [];
    chatWindow.innerHTML = data
      .map(m => `<div class="chat-bubble ${m.sender === role ? 'mine' : 'theirs'}">${m.sender}: ${m.text}</div>`)
      .join("");
    chatWindow.scrollTop = chatWindow.scrollHeight;
  }

  function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    const allMessages = JSON.parse(localStorage.getItem(chatKey)) || [];
    const newMsg = { sender: role, text, time: new Date().toLocaleTimeString() };
    allMessages.push(newMsg);
    localStorage.setItem(chatKey, JSON.stringify(allMessages));

    chatInput.value = "";
    renderMessages();
  }

  // Auto-refresh every 2 seconds to sync both dashboards
  setInterval(renderMessages, 2000);
}


// ===== FACTORY SECTION =====
function showRequests() {
  content.innerHTML = `
    <div class="card">
      <h2>My Material Requests</h2>
      <input type="text" id="matType" placeholder="Material type">
      <input type="number" id="matQty" placeholder="Quantity (kg)">
      <button class="btn" id="postReq">Post Request</button>
    </div>
    <div class="card">
      <h2>Recent Posts</h2>
      <table id="reqTable" width="100%">
        <tr><th>Material</th><th>Quantity</th><th>Status</th></tr>
        <tr><td>Maize</td><td>10000</td><td>Open</td></tr>
      </table>
    </div>
  `;

  document.getElementById("postReq").addEventListener("click", () => {
    const type = document.getElementById("matType").value.trim();
    const qty = document.getElementById("matQty").value.trim();
    if (!type || !qty) return alert("Please fill in both fields.");
    const row = document.createElement("tr");
    row.innerHTML = `<td>${type}</td><td>${qty}</td><td>Open</td>`;
    document.getElementById("reqTable").appendChild(row);
    document.getElementById("matType").value = "";
    document.getElementById("matQty").value = "";
  });
}


function showFarmers() {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.produce)) || [];
  content.innerHTML = `
    <div class="card">
      <h2>Available Farmers</h2>
      <table width="100%">
        <tr><th>Farmer</th><th>Product</th><th>Quantity</th><th>Action</th></tr>
        ${stored.length
          ? stored.map(p => `<tr><td>Local Farmer</td><td>${p.name}</td><td>${p.qty}kg</td><td><button class="btn">Contact</button></td></tr>`).join("")
          : "<tr><td colspan='4'>No active listings yet.</td></tr>"}
      </table>
    </div>
  `;
}


// ===== ADMIN SECTION =====
function showUsers() {
  content.innerHTML = `
    <div class="card">
      <h2>User Management</h2>
      <table width="100%">
        <tr><th>Name</th><th>Email</th><th>Role</th><th>Action</th></tr>
        <tr><td>Farmer A</td><td>farmera@f2f.com</td><td>Farmer</td><td><button class="btn">Approve</button></td></tr>
        <tr><td>Factory B</td><td>factoryb@f2f.com</td><td>Factory</td><td><button class="btn">Approve</button></td></tr>
      </table>
    </div>`;
}

function showReports() {
  content.innerHTML = `
    <div class="card">
      <h2>Reports</h2>
      <p>Monthly transactions summary under development.</p>
    </div>`;
}

function showSettings() {
  content.innerHTML = `
    <div class="card">
      <h2>System Settings</h2>
      <p>Configuration tools will be added later.</p>
    </div>`;
}


// ===== LOGOUT =====
function logout() {
  content.innerHTML = "<h2 style='color:#228B22;text-align:center;margin-top:100px;'>Logging out...</h2>";
  setTimeout(() => {
    localStorage.removeItem(STORAGE_KEYS.role);
    window.location.href = "factory-login.html";
  }, 1000);
}
