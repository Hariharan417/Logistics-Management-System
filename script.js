// Initial Seed Data matching the specification
const defaultData = {
  shipments: [
    {
      id: 1,
      tracking_number: "LOG-2026-001",
      origin: "Mumbai",
      destination: "Delhi",
      status: "In Transit",
      driver: "Rajesh Kumar",
      vehicle: "KA-01-AB-1234",
      estimated_delivery: "2026-12-20",
      actual_delivery: "",
      created_at: "2026-12-15"
    },
    {
      id: 2,
      tracking_number: "LOG-2026-002",
      origin: "Bengaluru",
      destination: "Chennai",
      status: "Delivered",
      driver: "Priya Sharma",
      vehicle: "TN-01-CD-5678",
      estimated_delivery: "2026-12-14",
      actual_delivery: "2026-12-14",
      created_at: "2026-12-12"
    },
    {
      id: 3,
      tracking_number: "LOG-2026-003",
      origin: "Hyderabad",
      destination: "Kolkata",
      status: "Out for Delivery",
      driver: "Arjun Nair",
      vehicle: "TS-09-EF-9012",
      estimated_delivery: "2026-12-16",
      actual_delivery: "",
      created_at: "2026-12-13"
    },
    {
      id: 4,
      tracking_number: "LOG-2026-004",
      origin: "Chennai",
      destination: "Mumbai",
      status: "Pending",
      driver: "Rajesh Kumar",
      vehicle: "KA-01-AB-1234",
      estimated_delivery: "2026-12-22",
      actual_delivery: "",
      created_at: "2026-12-15"
    }
  ],
  vehicles: [
    { id: 1, plate_number: "KA-01-AB-1234", type: "Heavy Truck", capacity: "5 Tons", status: "Active", driver_id: 1 },
    { id: 2, plate_number: "TN-01-CD-5678", type: "Cargo Van", capacity: "2 Tons", status: "Active", driver_id: 2 },
    { id: 3, plate_number: "TS-09-EF-9012", type: "Container", capacity: "10 Tons", status: "Maintenance", driver_id: 3 }
  ],
  drivers: [
    { id: 1, name: "Rajesh Kumar", license: "KA-01-20210045", contact: "+91 98765 43210", assigned_vehicle: "KA-01-AB-1234" },
    { id: 2, name: "Priya Sharma", license: "TN-02-20220089", contact: "+91 91234 56780", assigned_vehicle: "TN-01-CD-5678" },
    { id: 3, name: "Arjun Nair", license: "TS-09-20200012", contact: "+91 99887 76655", assigned_vehicle: "TS-09-EF-9012" }
  ],
  warehouses: [
    { id: 1, location: "Mumbai Central Hub", capacity: 10000, current_stock: 7400, items: "Electronics & Appliances" },
    { id: 2, location: "Chennai Port Depot", capacity: 8000, current_stock: 5200, items: "Automotive Parts" },
    { id: 3, location: "Delhi NCR Logistics Park", capacity: 12000, current_stock: 9600, items: "FMCG & Retail Goods" }
  ],
  orders: [
    { id: 101, customer: "Reliance Retail Ltd", items: "120 Cartons Consumer Goods", shipment_id: "LOG-2026-001", status: "Dispatched" },
    { id: 102, customer: "Apex Auto Components", items: "45 Pallets Spare Parts", shipment_id: "LOG-2026-002", status: "Completed" }
  ]
};

// Load state from localStorage or fallback to defaultData
let state = JSON.parse(localStorage.getItem("logisticsProState")) || defaultData;
let currentUser = JSON.parse(localStorage.getItem("logisticsProUser")) || null;
let isRegisterMode = false;

function saveState() {
  localStorage.setItem("logisticsProState", JSON.stringify(state));
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 3200);
}

// Navigation Handling
function navigateTo(targetId) {
  document.querySelectorAll(".page-section").forEach((sec) => sec.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach((link) => link.classList.remove("active"));

  const targetSection = document.getElementById(targetId);
  const activeLink = document.querySelector(`.nav-item[data-target="${targetId}"]`);
  if (targetSection) targetSection.classList.add("active");
  if (activeLink) {
    activeLink.classList.add("active");
    document.getElementById("pageTitle").textContent = activeLink.textContent.trim();
  }
  document.getElementById("sidebar").classList.remove("open");
}

document.querySelectorAll(".nav-item").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    navigateTo(link.dataset.target);
  });
});

// Mobile Sidebar & Dark Mode
document.getElementById("openSidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
});
document.getElementById("closeSidebar").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open");
});

document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  document.getElementById("darkModeToggle").innerHTML = isDark
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
});

// Auth Modal Logic
function openAuthModal() {
  if (currentUser) {
    currentUser = null;
    localStorage.removeItem("logisticsProUser");
    updateAuthUI();
    showToast("Logged out successfully.");
    return;
  }
  document.getElementById("authModal").classList.remove("hidden");
}

function closeAuthModal() {
  document.getElementById("authModal").classList.add("hidden");
}

document.getElementById("toggleAuthMode").addEventListener("click", (e) => {
  e.preventDefault();
  isRegisterMode = !isRegisterMode;
  document.getElementById("authTitle").textContent = isRegisterMode ? "Create LogisticsPro Account" : "Sign In to LogisticsPro";
  document.getElementById("authSubmitBtn").textContent = isRegisterMode ? "Register" : "Login";
  document.getElementById("registerNameGroup").classList.toggle("hidden", !isRegisterMode);
  document.getElementById("authSwitchText").textContent = isRegisterMode ? "Already have an account?" : "Don't have an account?";
  e.target.textContent = isRegisterMode ? "Login" : "Register";
});

document.getElementById("authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("authEmail").value.trim();
  const name = document.getElementById("authName").value.trim() || email.split("@")[0];
  currentUser = { name, email };
  localStorage.setItem("logisticsProUser", JSON.stringify(currentUser));
  updateAuthUI();
  closeAuthModal();
  showToast(`Welcome, ${currentUser.name}!`);
});

function updateAuthUI() {
  const userDisplay = document.getElementById("userDisplay");
  const authBtn = document.getElementById("authActionBtn");
  if (currentUser) {
    userDisplay.textContent = currentUser.name;
    authBtn.textContent = "Logout";
  } else {
    userDisplay.textContent = "Guest User";
    authBtn.textContent = "Login / Register";
  }
}

// Helper for Status Badge CSS Class
function getBadgeClass(status) {
  const key = status.toLowerCase().replace(/\s+/g, "");
  return `badge badge-${key}`;
}

// Populate Dropdowns across forms
function populateSelectOptions() {
  const driverSel = document.getElementById("shipDriver");
  const vehicleSel = document.getElementById("shipVehicle");
  const orderShipSel = document.getElementById("ordShipment");

  driverSel.innerHTML = state.drivers.map((d) => `<option value="${d.name}">${d.name}</option>`).join("");
  vehicleSel.innerHTML = state.vehicles.map((v) => `<option value="${v.plate_number}">${v.plate_number} (${v.type})</option>`).join("");
  orderShipSel.innerHTML = state.shipments
    .map((s) => `<option value="${s.tracking_number}">${s.tracking_number} (${s.origin} → ${s.destination})</option>`)
    .join("");
}

// Render Dashboard
function renderDashboard() {
  const total = state.shipments.length;
  const inTransit = state.shipments.filter((s) => s.status === "In Transit" || s.status === "Out for Delivery").length;
  const delivered = state.shipments.filter((s) => s.status === "Delivered").length;
  const revenue = total * 14500;

  document.getElementById("statTotalShipments").textContent = total;
  document.getElementById("statInTransit").textContent = inTransit;
  document.getElementById("statDelivered").textContent = delivered;
  document.getElementById("statRevenue").textContent = `₹${revenue.toLocaleString("en-IN")}`;

  const recentTbody = document.getElementById("dashboardRecentShipments");
  recentTbody.innerHTML = state.shipments
    .slice(0, 5)
    .map(
      (s) => `
      <tr>
        <td><a href="#" onclick="quickTrack('${s.tracking_number}')"><strong>${s.tracking_number}</strong></a></td>
        <td>${s.origin} → ${s.destination}</td>
        <td>${s.driver}</td>
        <td><span class="${getBadgeClass(s.status)}">${s.status}</span></td>
      </tr>`
    )
    .join("");

  const deliveryRate = total ? Math.round((delivered / total) * 100) : 0;
  const activeVehicles = state.vehicles.filter((v) => v.status === "Active").length;
  const fleetRate = state.vehicles.length ? Math.round((activeVehicles / state.vehicles.length) * 100) : 0;

  document.getElementById("performanceBars").innerHTML = `
    <div class="perf-row">
      <div style="display:flex;justify-content:space-between;"><span>Delivery Completion Rate</span><strong>${deliveryRate}%</strong></div>
      <div class="progress-wrap"><div class="progress-fill" style="width:${deliveryRate}%"></div></div>
    </div>
    <div class="perf-row">
      <div style="display:flex;justify-content:space-between;"><span>Active Fleet Utilization (${activeVehicles}/${state.vehicles.length})</span><strong>${fleetRate}%</strong></div>
      <div class="progress-wrap"><div class="progress-fill" style="width:${fleetRate}%"></div></div>
    </div>
  `;
}

// Render & Manage Shipments
function renderShipments() {
  const query = document.getElementById("shipmentSearch").value.toLowerCase();
  const statusFilter = document.getElementById("shipmentStatusFilter").value;

  const filtered = state.shipments.filter((s) => {
    const matchesText =
      s.tracking_number.toLowerCase().includes(query) ||
      s.origin.toLowerCase().includes(query) ||
      s.destination.toLowerCase().includes(query) ||
      s.driver.toLowerCase().includes(query);
    const matchesStatus = statusFilter === "ALL" || s.status === statusFilter;
    return matchesText && matchesStatus;
  });

  const tbody = document.getElementById("shipmentsTableBody");
  tbody.innerHTML = filtered
    .map(
      (s) => `
      <tr>
        <td><a href="#" onclick="quickTrack('${s.tracking_number}')"><strong>${s.tracking_number}</strong></a></td>
        <td>${s.origin}</td>
        <td>${s.destination}</td>
        <td>${s.driver}<br><small style="color:var(--text-muted)">${s.vehicle}</small></td>
        <td>${s.estimated_delivery}</td>
        <td>
          <select onchange="updateShipmentStatus(${s.id}, this.value)">
            ${["Pending", "In Transit", "Out for Delivery", "Delivered", "Cancelled"]
              .map((st) => `<option value="${st}" ${s.status === st ? "selected" : ""}>${st}</option>`)
              .join("")}
          </select>
        </td>
        <td>
          <button class="btn btn-danger" onclick="deleteShipment(${s.id})" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </td>
      </tr>`
    )
    .join("");
}

document.getElementById("shipmentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nextNum = String(state.shipments.length + 1).padStart(3, "0");
  const newShipment = {
    id: Date.now(),
    tracking_number: `LOG-2026-${nextNum}`,
    origin: document.getElementById("shipOrigin").value.trim(),
    destination: document.getElementById("shipDest").value.trim(),
    driver: document.getElementById("shipDriver").value,
    vehicle: document.getElementById("shipVehicle").value,
    estimated_delivery: document.getElementById("shipEstDate").value,
    status: document.getElementById("shipStatus").value,
    actual_delivery: "",
    created_at: new Date().toISOString().split("T")[0]
  };
  state.shipments.unshift(newShipment);
  saveState();
  e.target.reset();
  refreshAll();
  showToast(`Shipment ${newShipment.tracking_number} created & customer notified!`);
});

function updateShipmentStatus(id, newStatus) {
  const shipment = state.shipments.find((s) => s.id === id);
  if (shipment) {
    shipment.status = newStatus;
    if (newStatus === "Delivered") {
      shipment.actual_delivery = new Date().toISOString().split("T")[0];
    }
    saveState();
    refreshAll();
    showToast(`Notification sent: ${shipment.tracking_number} is now "${newStatus}".`);
  }
}

function deleteShipment(id) {
  state.shipments = state.shipments.filter((s) => s.id !== id);
  saveState();
  refreshAll();
  showToast("Shipment removed.");
}

document.getElementById("shipmentSearch").addEventListener("input", renderShipments);
document.getElementById("shipmentStatusFilter").addEventListener("change", renderShipments);

// Render & Manage Fleet (Vehicles & Drivers)
function renderFleet() {
  document.getElementById("vehiclesTableBody").innerHTML = state.vehicles
    .map(
      (v) => `
      <tr>
        <td><strong>${v.plate_number}</strong></td>
        <td>${v.type}</td>
        <td>${v.capacity}</td>
        <td><span class="badge ${v.status === "Active" ? "badge-delivered" : "badge-intransit"}">${v.status}</span></td>
        <td><button class="btn btn-danger" onclick="deleteVehicle(${v.id})"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`
    )
    .join("");

  document.getElementById("driversTableBody").innerHTML = state.drivers
    .map(
      (d) => `
      <tr>
        <td>#${d.id}</td>
        <td><strong>${d.name}</strong></td>
        <td>${d.license}</td>
        <td>${d.contact}</td>
        <td><button class="btn btn-danger" onclick="deleteDriver(${d.id})"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`
    )
    .join("");
}

document.getElementById("vehicleForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.vehicles.push({
    id: Date.now(),
    plate_number: document.getElementById("vehPlate").value.trim().toUpperCase(),
    type: document.getElementById("vehType").value,
    capacity: document.getElementById("vehCapacity").value.trim(),
    status: document.getElementById("vehStatus").value,
    driver_id: 1
  });
  saveState();
  e.target.reset();
  refreshAll();
  showToast("Vehicle added to fleet.");
});

document.getElementById("driverForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.drivers.push({
    id: state.drivers.length + 1,
    name: document.getElementById("drvName").value.trim(),
    license: document.getElementById("drvLicense").value.trim().toUpperCase(),
    contact: document.getElementById("drvContact").value.trim(),
    assigned_vehicle: ""
  });
  saveState();
  e.target.reset();
  refreshAll();
  showToast("Driver registered.");
});

function deleteVehicle(id) {
  state.vehicles = state.vehicles.filter((v) => v.id !== id);
  saveState();
  refreshAll();
}

function deleteDriver(id) {
  state.drivers = state.drivers.filter((d) => d.id !== id);
  saveState();
  refreshAll();
}

// Render & Manage Warehouses
function renderWarehouses() {
  document.getElementById("warehouseCards").innerHTML = state.warehouses
    .map((w) => {
      const pct = Math.min(100, Math.round((w.current_stock / w.capacity) * 100));
      return `
      <div class="card">
        <div class="card-header">
          <h4><i class="fa-solid fa-warehouse" style="color:var(--primary)"></i> ${w.location}</h4>
          <button class="btn btn-danger" onclick="deleteWarehouse(${w.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
        <p style="font-size:0.88rem;color:var(--text-muted);margin-bottom:0.5rem;">Category: <strong>${w.items}</strong></p>
        <div style="display:flex;justify-content:space-between;font-size:0.85rem;">
          <span>Stock: ${w.current_stock.toLocaleString()} / ${w.capacity.toLocaleString()} units</span>
          <strong>${pct}% Full</strong>
        </div>
        <div class="progress-wrap"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>`;
    })
    .join("");
}

document.getElementById("warehouseForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.warehouses.push({
    id: Date.now(),
    location: document.getElementById("whLocation").value.trim(),
    items: document.getElementById("whItem").value.trim(),
    capacity: Number(document.getElementById("whCapacity").value),
    current_stock: Number(document.getElementById("whStock").value)
  });
  saveState();
  e.target.reset();
  renderWarehouses();
  showToast("Warehouse inventory updated.");
});

function deleteWarehouse(id) {
  state.warehouses = state.warehouses.filter((w) => w.id !== id);
  saveState();
  renderWarehouses();
}

// Route Planning Calculator
document.getElementById("routeForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const origin = document.getElementById("routeOrigin").value;
  const dest = document.getElementById("routeDest").value;
  const priority = document.getElementById("routePriority").value;

  if (origin === dest) {
    document.getElementById("routeResult").innerHTML = `<strong style="color:#dc2626;">Origin and destination cannot be the same city.</strong>`;
    return;
  }

  const baseDistance = Math.abs(origin.length * 145 + dest.length * 130);
  const distanceKm = priority === "fastest" ? baseDistance : Math.round(baseDistance * 1.08);
  const hours = priority === "fastest" ? Math.round(distanceKm / 62) : Math.round(distanceKm / 50);
  const fuelCost = Math.round(distanceKm * (priority === "fastest" ? 18 : 14.5));

  document.getElementById("routeResult").innerHTML = `
    <h4>Optimal Route: ${origin} <i class="fa-solid fa-arrow-right"></i> ${dest}</h4>
    <p style="margin-top:0.5rem;">
      <strong>Mode:</strong> ${priority === "fastest" ? "National Highway Express" : "Eco Fuel-Saver Corridor"} |
      <strong>Distance:</strong> ${distanceKm} km |
      <strong>Est. Transit Time:</strong> ~${hours} hrs |
      <strong>Est. Fuel Cost:</strong> ₹${fuelCost.toLocaleString("en-IN")}
    </p>
  `;
});

// Orders Management
function renderOrders() {
  document.getElementById("ordersTableBody").innerHTML = state.orders
    .map(
      (o) => `
      <tr>
        <td>#ORD-${o.id}</td>
        <td><strong>${o.customer}</strong></td>
        <td>${o.items}</td>
        <td><a href="#" onclick="quickTrack('${o.shipment_id}')">${o.shipment_id}</a></td>
        <td><span class="badge ${o.status === "Completed" ? "badge-delivered" : "badge-outfordelivery"}">${o.status}</span></td>
        <td><button class="btn btn-danger" onclick="deleteOrder(${o.id})"><i class="fa-solid fa-trash"></i></button></td>
      </tr>`
    )
    .join("");
}

document.getElementById("orderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.orders.unshift({
    id: Math.floor(100 + Math.random() * 900),
    customer: document.getElementById("ordCustomer").value.trim(),
    items: document.getElementById("ordItems").value.trim(),
    shipment_id: document.getElementById("ordShipment").value,
    status: document.getElementById("ordStatus").value
  });
  saveState();
  e.target.reset();
  renderOrders();
  showToast("Customer order created.");
});

function deleteOrder(id) {
  state.orders = state.orders.filter((o) => o.id !== id);
  saveState();
  renderOrders();
}

// Real-Time Shipment Tracking
function quickTrack(trackingNumber) {
  navigateTo("tracking");
  document.getElementById("trackInput").value = trackingNumber;
  trackShipment();
}

function trackShipment() {
  const code = document.getElementById("trackInput").value.trim().toUpperCase();
  const output = document.getElementById("trackingOutput");
  const shipment = state.shipments.find((s) => s.tracking_number.toUpperCase() === code);

  if (!shipment) {
    output.innerHTML = `<p style="color:#dc2626;"><strong>No shipment found</strong> for tracking number "${code}". Try <code>LOG-2026-001</code>.</p>`;
    return;
  }

  const stages = ["Pending", "In Transit", "Out for Delivery", "Delivered"];
  const currentIdx = stages.indexOf(shipment.status);

  output.innerHTML = `
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
      <div>
        <h3>Tracking ID: ${shipment.tracking_number}</h3>
        <p>${shipment.origin} <strong>→</strong> ${shipment.destination}</p>
      </div>
      <div>
        <span class="${getBadgeClass(shipment.status)}">${shipment.status}</span>
        <p style="font-size:0.85rem;margin-top:0.3rem;">Est. Delivery: <strong>${shipment.estimated_delivery}</strong></p>
      </div>
    </div>
    <p style="margin-top:0.75rem;font-size:0.9rem;">Assigned Driver: <strong>${shipment.driver}</strong> | Vehicle: <strong>${shipment.vehicle}</strong></p>
    ${
      shipment.status === "Cancelled"
        ? `<p style="color:#dc2626;margin-top:1rem;font-weight:600;">This shipment has been cancelled.</p>`
        : `<div class="timeline-steps">
            ${stages
              .map(
                (stage, idx) => `
              <div class="step-box ${idx <= currentIdx ? "done" : ""}">
                <i class="fa-solid ${idx <= currentIdx ? "fa-circle-check" : "fa-clock"}"></i>
                <div>${stage}</div>
              </div>`
              )
              .join("")}
          </div>`
    }
  `;
}

// Reports & CSV Export
function renderReports() {
  document.getElementById("reportsTableBody").innerHTML = state.shipments
    .map(
      (s) => `
      <tr>
        <td>${s.tracking_number}</td>
        <td>${s.origin} → ${s.destination}</td>
        <td>${s.driver}</td>
        <td>${s.vehicle}</td>
        <td>${s.created_at}</td>
        <td>${s.estimated_delivery}</td>
        <td><span class="${getBadgeClass(s.status)}">${s.status}</span></td>
      </tr>`
    )
    .join("");
}

function exportCSV() {
  const headers = ["Tracking Number", "Origin", "Destination", "Driver", "Vehicle", "Created Date", "Est Delivery", "Status"];
  const rows = state.shipments.map((s) => [
    s.tracking_number,
    s.origin,
    s.destination,
    s.driver,
    s.vehicle,
    s.created_at,
    s.estimated_delivery,
    s.status
  ]);

  const csvContent =
    "data:text/csv;charset=utf-8," +
    [headers.join(","), ...rows.map((r) => r.map((val) => `"${val}"`).join(","))].join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "LogisticsPro_Report_WD-LOG-001.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast("CSV Report downloaded!");
}

// Refresh all views
function refreshAll() {
  populateSelectOptions();
  renderDashboard();
  renderShipments();
  renderFleet();
  renderWarehouses();
  renderOrders();
  renderReports();
  updateAuthUI();
}

refreshAll();
