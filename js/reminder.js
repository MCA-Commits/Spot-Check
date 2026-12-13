(() => {
  'use strict';

  const BOOKINGS_KEY = 'spotCheckBookings';
  const HISTORY_KEY = 'spotCheckReminderHistory';
  const elements = {
    upcoming: document.getElementById('upcomingBookings'),
    bookingHistory: document.getElementById('bookingHistory'),
    reminderHistory: document.getElementById('reminderHistory'),
    countdownDetails: document.getElementById('countdownDetails'),
    countdown: document.getElementById('countdown'),
    countDays: document.getElementById('countDays'),
    countHours: document.getElementById('countHours'),
    countMinutes: document.getElementById('countMinutes'),
    countSeconds: document.getElementById('countSeconds'),
    notificationButton: document.getElementById('notificationButton'),
    notificationStatus: document.getElementById('notificationStatus'),
    storageError: document.getElementById('storageError'),
    reminderAlert: document.getElementById('reminderAlert'),
    reminderAlertTitle: document.getElementById('reminderAlertTitle'),
    reminderAlertMessage: document.getElementById('reminderAlertMessage'),
    dismissAlert: document.getElementById('dismissAlert')
  };
  let upcomingBookings = [];
  let lastStatusSync = 0;
  let dismissedAlertId = '';
  const notifiedInSession = new Set();

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function readArray(key) {
    const raw = localStorage.getItem(key);
    if (raw === null) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.every((item) => item && typeof item === 'object' && !Array.isArray(item))) {
      throw new Error(`Stored data for ${key} is not a valid list of records.`);
    }
    return parsed;
  }

  function getBookingDateTime(booking) {
    if (typeof booking.date !== 'string' || typeof booking.time !== 'string') return null;
    const dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(booking.date);
    if (!dateParts) return null;

    let hours;
    let minutes;
    const twelveHourTime = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(booking.time.trim());
    if (twelveHourTime) {
      const hour = Number(twelveHourTime[1]);
      hours = Number(twelveHourTime[1]) % 12;
      minutes = Number(twelveHourTime[2]);
      if (hour < 1 || hour > 12 || minutes > 59) return null;
      if (twelveHourTime[3].toUpperCase() === 'PM') hours += 12;
    } else {
      const twentyFourHourTime = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(booking.time.trim());
      if (!twentyFourHourTime) return null;
      hours = Number(twentyFourHourTime[1]);
      minutes = Number(twentyFourHourTime[2]);
    }

    const [, year, month, day] = dateParts.map(Number);
    const dateTime = new Date(year, month - 1, day, hours, minutes);
    if (dateTime.getFullYear() !== year || dateTime.getMonth() !== month - 1 ||
        dateTime.getDate() !== day || dateTime.getHours() !== hours || dateTime.getMinutes() !== minutes) {
      return null;
    }
    return dateTime;
  }

  function formatDate(value) {
    const date = new Date(`${value}T12:00:00`);
    return Number.isNaN(date.getTime())
      ? 'Date unavailable'
      : date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function formatTime(value) {
    return value || 'Time unavailable';
  }

  function normalizeStatus(booking) {
    const status = String(booking.status || 'confirmed').toLowerCase();
    if (status === 'canceled') return 'cancelled';
    if (status === 'confirmed' || status === 'cancelled' || status === 'completed') return status;
    return 'confirmed';
  }

  function readReminderHistory() {
    return readArray(HISTORY_KEY);
  }

  function renderBookingCard(booking) {
    const dishes = Array.isArray(booking.dishes)
      ? booking.dishes.map((dish) => typeof dish === 'string' ? dish : dish?.name).filter(Boolean)
      : [];
    const status = normalizeStatus(booking);
    const foodText = dishes.length ? dishes.join(', ') : 'No food selected';
    const customer = booking.customerName || booking.name || 'Name not provided';
    return `<article class="booking-card">
      <div class="booking-card-top">
        <span class="booking-id">Booking ${escapeHtml(booking.id || 'ID unavailable')}</span>
        <span class="status status-${status}">${escapeHtml(status)}</span>
      </div>
      <h3>${escapeHtml(booking.restaurantName || 'Restaurant unavailable')}</h3>
      <p class="booking-customer">${escapeHtml(customer)}</p>
      <dl class="booking-details">
        <div><dt>Date</dt><dd>${escapeHtml(formatDate(booking.date))}</dd></div>
        <div><dt>Time</dt><dd>${escapeHtml(formatTime(booking.time))}</dd></div>
        <div><dt>Seating</dt><dd>${escapeHtml(booking.seating || 'Not specified')}</dd></div>
        <div><dt>Guests</dt><dd>${escapeHtml(booking.guests ?? 'Not specified')}</dd></div>
        <div class="food-list"><dt>Selected food</dt><dd>${escapeHtml(foodText)}</dd></div>
      </dl>
      ${status === 'confirmed' ? `<div class="card-actions"><button class="cancel-button" type="button" data-cancel-booking="${escapeHtml(booking.id || '')}">Cancel reservation</button></div>` : ''}
    </article>`;
  }

  function renderHistoryItem(booking) {
    const status = normalizeStatus(booking);
    return `<article class="history-item">
      <div>
        <strong>${escapeHtml(booking.restaurantName || 'Restaurant unavailable')} · ${escapeHtml(booking.id || 'ID unavailable')}</strong>
        <p>${escapeHtml(formatDate(booking.date))} at ${escapeHtml(formatTime(booking.time))} · ${escapeHtml(booking.seating || 'Seating not specified')}</p>
      </div>
      <span class="status status-${status}">${escapeHtml(status)}</span>
    </article>`;
  }

  function renderReminderHistory(history) {
    if (!history.length) {
      elements.reminderHistory.innerHTML = '<p class="empty-state">No reminders have been sent on this device yet.</p>';
      return;
    }
    elements.reminderHistory.innerHTML = history.slice().reverse().slice(0, 10).map((entry) =>
      `<article class="history-item">
        <div>
          <strong>${escapeHtml(entry.restaurantName || 'Restaurant unavailable')} · ${escapeHtml(entry.bookingId || 'ID unavailable')}</strong>
          <p>Reminder sent ${escapeHtml(new Date(entry.sentAt).toLocaleString())} · ${escapeHtml(formatDate(entry.date))} at ${escapeHtml(formatTime(entry.time))} · ${escapeHtml(entry.seating || 'Seating not specified')}</p>
        </div>
      </article>`
    ).join('');
  }

  function updateCompletedBookings(bookings, now) {
    let changed = false;
    const updated = bookings.map((booking) => {
      const status = normalizeStatus(booking);
      const dateTime = getBookingDateTime(booking);
      if (status === 'confirmed' && dateTime && dateTime <= now) {
        changed = true;
        return { ...booking, status: 'completed', completedAt: now.toISOString() };
      }
      if (!booking.status && status === 'confirmed') {
        changed = true;
        return { ...booking, status: 'confirmed' };
      }
      return booking;
    });
    if (changed) localStorage.setItem(BOOKINGS_KEY, JSON.stringify(updated));
    return updated;
  }

  function setCountdown(booking, now) {
    if (!booking) {
      elements.countdownDetails.textContent = 'No upcoming reservations yet.';
      elements.countdown.setAttribute('aria-label', 'No upcoming reservation countdown');
      [elements.countDays, elements.countHours, elements.countMinutes, elements.countSeconds]
        .forEach((item) => { item.textContent = '--'; });
      return;
    }

    const dateTime = getBookingDateTime(booking);
    if (!dateTime) {
      elements.countdownDetails.textContent = 'The next reservation has an invalid date or time.';
      return;
    }
    const remaining = Math.max(0, dateTime.getTime() - now.getTime());
    const totalSeconds = Math.floor(remaining / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    elements.countDays.textContent = String(days).padStart(2, '0');
    elements.countHours.textContent = String(hours).padStart(2, '0');
    elements.countMinutes.textContent = String(minutes).padStart(2, '0');
    elements.countSeconds.textContent = String(seconds).padStart(2, '0');
    elements.countdownDetails.textContent = `${booking.restaurantName || 'Your restaurant'} · ${formatDate(booking.date)} at ${formatTime(booking.time)}`;
    elements.countdown.setAttribute('aria-label', `${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until your reservation`);
  }

  function showStorageError(error) {
    elements.storageError.textContent = `Browser storage could not be read or saved: ${error.message}`;
    elements.storageError.hidden = false;
  }

  function refresh() {
    try {
      const now = new Date();
      const bookings = updateCompletedBookings(readArray(BOOKINGS_KEY), now);
      const history = readReminderHistory();
      const invalid = bookings.filter((booking) =>
        normalizeStatus(booking) === 'confirmed' && !getBookingDateTime(booking)
      );
      upcomingBookings = bookings
        .filter((booking) => normalizeStatus(booking) === 'confirmed')
        .map((booking) => ({ booking, dateTime: getBookingDateTime(booking) }))
        .filter((item) => item.dateTime && item.dateTime > now)
        .sort((a, b) => a.dateTime - b.dateTime)
        .map((item) => item.booking);

      elements.storageError.hidden = true;
      elements.upcoming.innerHTML = upcomingBookings.length
        ? upcomingBookings.map(renderBookingCard).join('')
        : '<p class="empty-state">No upcoming reservations. Confirm a booking and it will appear here automatically.</p>';
      const nonUpcoming = bookings
        .filter((booking) => ['cancelled', 'completed'].includes(normalizeStatus(booking)))
        .sort((a, b) => String(b.completedAt || b.cancelledAt || b.date).localeCompare(String(a.completedAt || a.cancelledAt || a.date)));
      elements.bookingHistory.innerHTML = nonUpcoming.length
        ? nonUpcoming.map(renderHistoryItem).join('')
        : '<p class="empty-state">Cancelled and completed reservations will appear here.</p>';
      if (invalid.length) {
        const warning = document.createElement('p');
        warning.className = 'empty-state';
        warning.setAttribute('role', 'status');
        warning.textContent = `${invalid.length} confirmed reservation${invalid.length === 1 ? '' : 's'} could not be scheduled because the saved date or time is invalid.`;
        elements.upcoming.append(warning);
      }
      renderReminderHistory(history);
      setCountdown(upcomingBookings[0], now);
      lastStatusSync = now.getTime();
      return bookings;
    } catch (error) {
      showStorageError(error);
      return null;
    }
  }

  function showReminderAlert(booking) {
    if (dismissedAlertId === booking.id) return;
    elements.reminderAlertTitle.textContent = 'Your reservation is coming up';
    elements.reminderAlertMessage.textContent =
      `${booking.restaurantName || 'Your reservation'} · ${booking.id} · ${formatDate(booking.date)} at ${formatTime(booking.time)} · ${booking.seating || 'Seating not specified'}`;
    elements.reminderAlert.hidden = false;
    dismissedAlertId = booking.id;
  }

  function checkReminders() {
    let bookings;
    let history;
    try {
      bookings = readArray(BOOKINGS_KEY);
      history = readReminderHistory();
    } catch (error) {
      showStorageError(error);
      return;
    }

    const now = new Date();
    let historyChanged = false;
    bookings.forEach((booking) => {
      if (normalizeStatus(booking) !== 'confirmed' || !booking.id ||
          notifiedInSession.has(booking.id) || history.some((entry) => entry.bookingId === booking.id)) return;
      const dateTime = getBookingDateTime(booking);
      if (!dateTime || now < new Date(dateTime.getTime() - 30 * 60 * 1000) || now >= dateTime) return;

      const sentAt = now.toISOString();
      const entry = {
        bookingId: booking.id,
        restaurantName: booking.restaurantName || '',
        date: booking.date,
        time: booking.time,
        seating: booking.seating || '',
        sentAt
      };
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify([...history, entry].slice(-50)));
      } catch (error) {
        showStorageError(error);
      }
      notifiedInSession.add(booking.id);
      history.push(entry);
      history.splice(0, Math.max(0, history.length - 50));
      historyChanged = true;

      showReminderAlert(booking);
      if ('Notification' in window && Notification.permission === 'granted') {
        try {
          const notification = new Notification('Spot Check reservation reminder', {
            body: `Booking ${booking.id} · ${formatDate(booking.date)} at ${formatTime(booking.time)} · ${booking.seating || 'Seating not specified'}`
          });
          notification.onclick = () => {
            window.focus();
            notification.close();
          };
        } catch (error) {
          elements.notificationStatus.textContent = `The browser could not display a notification: ${error.message}. The in-page reminder is still available.`;
        }
      }
    });
    if (historyChanged) renderReminderHistory(history);
  }

  function updateNotificationButton() {
    if (!('Notification' in window)) {
      elements.notificationButton.disabled = true;
      elements.notificationButton.textContent = 'Notifications unavailable';
      elements.notificationStatus.textContent = 'This browser does not support desktop notifications. In-page reminders are still enabled.';
      return;
    }
    const permission = Notification.permission;
    if (permission === 'granted') {
      elements.notificationButton.textContent = 'Notifications enabled';
      elements.notificationButton.disabled = true;
      elements.notificationStatus.textContent = 'Browser notifications are enabled for this site.';
    } else if (permission === 'denied') {
      elements.notificationButton.textContent = 'Notifications blocked';
      elements.notificationButton.disabled = true;
      elements.notificationStatus.textContent = 'Notifications are blocked in browser settings. In-page reminders remain available.';
    } else {
      elements.notificationButton.textContent = 'Enable notifications';
      elements.notificationButton.disabled = false;
      elements.notificationStatus.textContent = 'Allow browser notifications to receive a reminder outside the page.';
    }
  }

  elements.notificationButton.addEventListener('click', async () => {
    if (!('Notification' in window)) return;
    try {
      const permission = await Notification.requestPermission();
      updateNotificationButton();
      if (permission === 'granted') {
        elements.notificationStatus.textContent = 'Notifications enabled. You will be reminded 30 minutes before a confirmed booking while this page is open.';
      } else if (permission === 'denied') {
        elements.notificationStatus.textContent = 'Permission was denied. You can still use in-page reminders.';
      } else {
        elements.notificationStatus.textContent = 'No permission choice was made. You can enable notifications later.';
      }
    } catch (error) {
      elements.notificationStatus.textContent = `Notification permission could not be requested: ${error.message}.`;
    }
  });

  elements.upcoming.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cancel-booking]');
    if (!button) return;
    const bookingId = button.dataset.cancelBooking;
    if (!bookingId || !window.confirm(`Cancel reservation ${bookingId}?`)) return;
    try {
      const bookings = readArray(BOOKINGS_KEY);
      const booking = bookings.find((item) => item.id === bookingId);
      if (!booking || normalizeStatus(booking) !== 'confirmed') return;
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings.map((item) =>
        item.id === bookingId
          ? { ...item, status: 'cancelled', cancelledAt: new Date().toISOString() }
          : item
      )));
      refresh();
    } catch (error) {
      showStorageError(error);
    }
  });

  elements.dismissAlert.addEventListener('click', () => {
    elements.reminderAlert.hidden = true;
  });
  window.addEventListener('storage', (event) => {
    if (event.key === null || [BOOKINGS_KEY, HISTORY_KEY].includes(event.key)) refresh();
  });
  window.addEventListener('focus', refresh);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });

  updateNotificationButton();
  refresh();
  checkReminders();
  window.setInterval(() => {
    const now = new Date();
    setCountdown(upcomingBookings[0], now);
    checkReminders();
    if (now.getTime() - lastStatusSync >= 60000) refresh();
  }, 1000);
})();
