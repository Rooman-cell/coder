// --- SERVICES ---
async function getServices() {
  const res = await fetch(API_BASE + 'services.php');
  return res.json();
}

async function createService(service) {
  const res = await fetch(API_BASE + 'services.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'create', ...service})
  });
  return res.json();
}

async function updateService(service) {
  const res = await fetch(API_BASE + 'services.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'update', ...service})
  });
  return res.json();
}

async function deleteService(id) {
  const res = await fetch(API_BASE + 'services.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'delete', id})
  });
  return res.json();
}

// --- STAFF ---
async function getStaff() {
  const res = await fetch(API_BASE + 'staff.php');
  return res.json();
}

async function createStaff(staff) {
  const res = await fetch(API_BASE + 'staff.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'create', ...staff})
  });
  return res.json();
}

async function updateStaff(staff) {
  const res = await fetch(API_BASE + 'staff.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'update', ...staff})
  });
  return res.json();
}

async function deleteStaff(id) {
  const res = await fetch(API_BASE + 'staff.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'delete', id})
  });
  return res.json();
}
// Hotel Management System API JS
// Adjust API_BASE if your backend folder is elsewhere
const API_BASE = '/Hotel-Management/api/';

// --- AUTH ---
async function registerUser(data) {
  const res = await fetch(API_BASE + 'auth.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'register', ...data})
  });
  return res.json();
}

async function loginUser(email, password) {
  const res = await fetch(API_BASE + 'auth.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'login', email, password})
  });
  return res.json();
}

// --- ROOMS ---
async function getRooms() {
  const res = await fetch(API_BASE + 'rooms.php');
  return res.json();
}

async function createRoom(room) {
  const res = await fetch(API_BASE + 'rooms.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'create', ...room})
  });
  return res.json();
}

async function updateRoom(room) {
  const res = await fetch(API_BASE + 'rooms.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'update', ...room})
  });
  return res.json();
}

async function deleteRoom(id) {
  const res = await fetch(API_BASE + 'rooms.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'delete', id})
  });
  return res.json();
}

// --- BOOKINGS ---
async function getBookings() {
  const res = await fetch(API_BASE + 'bookings.php');
  return res.json();
}

async function createBooking(booking) {
  const res = await fetch(API_BASE + 'bookings.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'create', ...booking})
  });
  return res.json();
}

async function updateBooking(booking) {
  const res = await fetch(API_BASE + 'bookings.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'update', ...booking})
  });
  return res.json();
}

async function deleteBooking(id) {
  const res = await fetch(API_BASE + 'bookings.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'delete', id})
  });
  return res.json();
}

// --- CUSTOMERS ---
async function getCustomers() {
  const res = await fetch(API_BASE + 'customers.php');
  return res.json();
}

async function createCustomer(customer) {
  const res = await fetch(API_BASE + 'customers.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'create', ...customer})
  });
  return res.json();
}

async function updateCustomer(customer) {
  const res = await fetch(API_BASE + 'customers.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'update', ...customer})
  });
  return res.json();
}

async function deleteCustomer(id) {
  const res = await fetch(API_BASE + 'customers.php', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({action: 'delete', id})
  });
  return res.json();
}
