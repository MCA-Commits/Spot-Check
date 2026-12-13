const bookingForm = document.getElementById('bookingForm');
const customerName = document.getElementById('customerName');
const bookingDate = document.getElementById('bookingDate');
const bookingTime = document.getElementById('bookingTime');
const guestCount = document.getElementById('guestCount');
const seatingOptions = document.getElementById('seatingOptions');
const availabilityNote = document.getElementById('availabilityNote');
const foodMenu = document.getElementById('foodMenu');
const bookingMessage = document.getElementById('bookingMessage');

const params = new URLSearchParams(window.location.search);
let bookingDraft = null;

try {
  bookingDraft = JSON.parse(sessionStorage.getItem('spotCheckBookingDraft')) || null;
} catch (_) {
  bookingDraft = null;
}

const restaurantId = params.get('restaurant') || bookingDraft?.restaurantId;
const seatingId = params.get('seating') || (bookingDraft?.seatingType ? bookingDraft.seatingType.toLowerCase() : null);
const restaurant = (typeof PERUNDURAI_RESTAURANTS !== 'undefined'
  ? PERUNDURAI_RESTAURANTS.find((item) => item.id === restaurantId)
  : null) || PERUNDURAI_RESTAURANTS?.[0] || null;

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function formatDate(value) {
  if (!value) return 'Not selected';
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime())
    ? 'Not selected'
    : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function rupees(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN')}`;
}

function setMinimumDate() {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const dd = String(today.getDate()).padStart(2, '0');
  bookingDate.min = `${yyyy}-${mm}-${dd}`;
  bookingDate.value = `${yyyy}-${mm}-${dd}`;
}

function getSelectedSeating() {
  const selected = seatingOptions.querySelector('input[name="seating"]:checked');
  return selected ? restaurant.seatingTypes.find((zone) => zone.id === selected.value) : null;
}

function getSelectedDishes() {
  return [...foodMenu.querySelectorAll('input[name="dish"]:checked')]
    .map((input) => restaurant.menu.find((item) => item.id === input.value))
    .filter(Boolean);
}

function updateSummary() {
  document.getElementById('summaryRestaurant').textContent = restaurant?.name || 'Restaurant not available';
  document.getElementById('summaryDate').textContent = formatDate(bookingDate.value);
  document.getElementById('summaryTime').textContent = bookingTime.value || 'Not selected';
  document.getElementById('summaryGuests').textContent = guestCount.value || '0';

  const seating = getSelectedSeating();
  document.getElementById('summarySeating').textContent = seating?.label || 'Not selected';

  const dishes = getSelectedDishes();
  const orderSummary = document.getElementById('orderSummary');
  if (dishes.length === 0) {
    orderSummary.innerHTML = '<p class="empty-bookings">No dishes selected.</p>';
  } else {
    orderSummary.innerHTML = dishes.map((dish) =>
      `<div class="summary-line"><span>${escapeHtml(dish.name)}</span><strong>${rupees(dish.price)}</strong></div>`
    ).join('');
  }

  const total = dishes.reduce((sum, dish) => sum + dish.price, 0);
  document.getElementById('summaryTotal').textContent = rupees(total);
}

function renderSeating() {
  if (!restaurant) return;
  seatingOptions.innerHTML = restaurant.seatingTypes.map((zone) =>
    `<label class="seating-option">
      <input type="radio" name="seating" value="${escapeHtml(zone.id)}">
      <span>
        <strong>${escapeHtml(zone.label)}</strong>
        <small>${escapeHtml(zone.description)}</small>
        <span class="seat-count">${zone.availableTables} tables available · ${zone.seats} seats</span>
      </span>
    </label>`
  ).join('');

  seatingOptions.addEventListener('change', (event) => {
    if (event.target.name !== 'seating') return;
    const zone = restaurant.seatingTypes.find((item) => item.id === event.target.value);
    availabilityNote.textContent = zone
      ? `${zone.availableTables} tables are available in ${zone.label}; up to ${zone.seats} seats can be accommodated.`
      : 'Select a seating area to check availability.';
    updateSummary();
  });

  const preselected = restaurant.seatingTypes.find((zone) =>
    zone.id === seatingId || zone.type.toLowerCase() === String(seatingId || '').toLowerCase()
  );
  if (preselected) {
    const radio = seatingOptions.querySelector(`input[value="${preselected.id}"]`);
    if (radio) radio.checked = true;
  }
  if (preselected) {
    availabilityNote.textContent = `${preselected.availableTables} tables are available in ${preselected.label}; up to ${preselected.seats} seats can be accommodated.`;
  }
}

function renderMenu() {
  if (!restaurant) return;
  const shortlisted = new Set(
    bookingDraft?.shortlistedDishes || []
  );

  foodMenu.innerHTML = restaurant.menu.map((dish) => {
    const unavailable = !dish.isAvailable;
    const checked = shortlisted.has(dish.name) && !unavailable;
    return `<div class="food-item ${unavailable ? 'unavailable' : ''}">
      <label>
        <input type="checkbox" name="dish" value="${escapeHtml(dish.id)}" ${unavailable ? 'disabled' : ''} ${checked ? 'checked' : ''}>
        <span>
          <strong>${escapeHtml(dish.name)}</strong>
          <small>${escapeHtml(dish.description)}</small>
          ${unavailable ? `<span class="unavailable-tag">Unavailable · ${escapeHtml(dish.unavailableReason || 'Not available')}</span>` : ''}
        </span>
      </label>
      <span class="food-price">${rupees(dish.price)}</span>
    </div>`;
  }).join('');

  foodMenu.addEventListener('change', updateSummary);
}

function showMessage(message, isSuccess = false) {
  bookingMessage.textContent = message;
  bookingMessage.className = `booking-message show${isSuccess ? ' success' : ''}`;
  bookingMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function clearMessage() {
  bookingMessage.textContent = '';
  bookingMessage.className = 'booking-message';
}

function getSavedBookings() {
  try {
    return JSON.parse(localStorage.getItem('spotCheckBookings')) || [];
  } catch (_) {
    return [];
  }
}

function saveBookings(bookings) {
  localStorage.setItem('spotCheckBookings', JSON.stringify(bookings));
}

function renderSavedBookings() {
  const container = document.getElementById('savedBookings');
  const bookings = getSavedBookings();
  if (bookings.length === 0) {
    container.innerHTML = '<p class="empty-bookings">No saved bookings yet.</p>';
    return;
  }

  container.innerHTML = bookings.map((booking) => {
    const status = String(booking.status || 'confirmed').toLowerCase();
    const canCancel = status === 'confirmed';
    return `<article class="saved-booking">
      <div>
        <strong>${escapeHtml(booking.restaurantName)}</strong>
        <p>${escapeHtml(formatDate(booking.date))} · ${escapeHtml(booking.time)} · ${booking.guests} guests</p>
        <p>${escapeHtml(booking.seating)} · ${escapeHtml(booking.id)}</p>
      </div>
      <div class="saved-booking-actions">
        <button type="button" data-view="${escapeHtml(booking.id)}">View</button>
        ${canCancel ? `<button type="button" class="cancel-booking" data-cancel="${escapeHtml(booking.id)}">Cancel</button>` : ''}
      </div>
    </article>`;
  }).join('');
}

function showConfirmation(booking) {
  document.getElementById('confirmationId').textContent = booking.id;
  document.getElementById('confirmationDetails').innerHTML = `
    <div class="summary-line"><span>Restaurant</span><strong>${escapeHtml(booking.restaurantName)}</strong></div>
    <div class="summary-line"><span>Visit</span><strong>${escapeHtml(formatDate(booking.date))} at ${escapeHtml(booking.time)}</strong></div>
    <div class="summary-line"><span>Seating</span><strong>${escapeHtml(booking.seating)}</strong></div>
    <div class="summary-line"><span>Guests</span><strong>${booking.guests}</strong></div>
  `;
  document.getElementById('confirmationPanel').classList.remove('hidden');
  document.getElementById('confirmationPanel').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearMessage();

  if (!restaurant) {
    showMessage('Restaurant details could not be loaded. Please return to the restaurant directory.');
    return;
  }

  if (!bookingDate.value) {
    showMessage('Please select a booking date.');
    bookingDate.focus();
    return;
  }

  if (!bookingTime.value) {
    showMessage('Please select a booking time.');
    bookingTime.focus();
    return;
  }

  if (!customerName.value.trim()) {
    showMessage('Please enter your name.');
    customerName.focus();
    return;
  }

  const guests = Number(guestCount.value);
  if (!Number.isInteger(guests) || guests < 1 || guests > 16) {
    showMessage('Please enter a guest count between 1 and 16.');
    guestCount.focus();
    return;
  }

  const seating = getSelectedSeating();
  if (!seating) {
    showMessage('Please choose your preferred seating area.');
    seatingOptions.querySelector('input')?.focus();
    return;
  }

  const dishes = getSelectedDishes();
  const payment = bookingForm.querySelector('input[name="payment"]:checked')?.value || 'pay-at-restaurant';
  const booking = {
    id: `SC-${Date.now().toString(36).toUpperCase().slice(-7)}`,
    customerName: customerName.value.trim(),
    restaurantName: restaurant.name,
    date: bookingDate.value,
    time: bookingTime.value,
    guests,
    seating: seating.label,
    dishes: dishes.map((dish) => ({ id: dish.id, name: dish.name, price: dish.price })),
    total: dishes.reduce((sum, dish) => sum + dish.price, 0),
    payment,
    status: 'confirmed',
    createdAt: new Date().toISOString()
  };

  const bookings = getSavedBookings();
  bookings.unshift(booking);
  saveBookings(bookings.slice(0, 20));

  renderSavedBookings();
  showConfirmation(booking);
  showMessage('Your table booking was confirmed and saved.', true);
});

document.getElementById('savedBookings').addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]');
  const cancelButton = event.target.closest('[data-cancel]');

  if (viewButton) {
    const booking = getSavedBookings().find((item) => item.id === viewButton.dataset.view);
    if (booking) showConfirmation(booking);
  }

  if (cancelButton) {
    const id = cancelButton.dataset.cancel;
    const bookings = getSavedBookings().map((item) =>
      item.id === id ? { ...item, status: 'cancelled', cancelledAt: new Date().toISOString() } : item
    );
    saveBookings(bookings);
    renderSavedBookings();
    showMessage('The saved booking was cancelled.');
  }
});

document.getElementById('newBookingBtn').addEventListener('click', () => {
  document.getElementById('confirmationPanel').classList.add('hidden');
  clearMessage();
  bookingForm.reset();
  setMinimumDate();
  guestCount.value = '2';
  renderSeating();
  renderMenu();
  updateSummary();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

[bookingDate, bookingTime, guestCount].forEach((input) => {
  input.addEventListener('input', updateSummary);
  input.addEventListener('change', updateSummary);
});

if (restaurant) {
  document.getElementById('bookingRestaurantTagline').textContent =
    `${restaurant.name} · ${restaurant.address}`;
  document.title = `Reserve at ${restaurant.name} - Spot Check`;
}

setMinimumDate();
renderSeating();
renderMenu();
updateSummary();
renderSavedBookings();
