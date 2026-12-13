const STORAGE_KEY = "restaurantBookings";

function getBookings() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveBookings(bookings) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

// Display upcoming reservations
function displayReminders() {

    const reminderList = document.getElementById("reminderList");
    const bookings = getBookings();

    reminderList.innerHTML = "";

    const now = new Date();

    const upcomingBookings = bookings.filter(booking => {
        const bookingDate = new Date(
            `${booking.date}T${booking.time}`
        );

        return bookingDate >= now &&
               booking.status !== "cancelled";
    });

    if (upcomingBookings.length === 0) {
        reminderList.innerHTML = `
            <div class="empty-message">
                <h3>No Upcoming Reservations</h3>
                <p>Your upcoming bookings will appear here.</p>
            </div>
        `;
        return;
    }

    upcomingBookings.forEach(booking => {

        const card = document.createElement("div");
        card.className = "reminder-card";

        card.innerHTML = `
            <h3>Restaurant Reservation</h3>

            <div class="booking-details">
                <p><b>Booking ID:</b> ${booking.bookingId}</p>
                <p><b>Date:</b> ${booking.date}</p>
                <p><b>Time:</b> ${booking.time}</p>
                <p><b>Seat:</b> ${booking.seat}</p>
                <p><b>Guests:</b> ${booking.guests}</p>
                <p><b>Status:</b> ${booking.status || "Confirmed"}</p>
            </div>

            <div class="reminder-buttons">
                <button class="confirm-btn"
                    onclick="confirmBooking('${booking.bookingId}')">
                    Confirm
                </button>

                <button class="cancel-btn"
                    onclick="cancelBooking('${booking.bookingId}')">
                    Cancel
                </button>
            </div>
        `;

        reminderList.appendChild(card);
    });
}

// Confirm reservation
function confirmBooking(id) {

    const bookings = getBookings();

    const booking = bookings.find(
        item => String(item.bookingId) === String(id)
    );

    if (booking) {
        booking.status = "Confirmed";
        saveBookings(bookings);
        displayReminders();
        alert("Your reservation is confirmed!");
    }
}

// Cancel reservation
function cancelBooking(id) {

    if (!confirm("Are you sure you want to cancel this booking?")) {
        return;
    }

    const bookings = getBookings();

    const booking = bookings.find(
        item => String(item.bookingId) === String(id)
    );

    if (booking) {
        booking.status = "cancelled";
        saveBookings(bookings);
        displayReminders();
        alert("Your reservation has been cancelled.");
    }
}

// Enable browser notifications
function enableNotifications() {

    if (!("Notification" in window)) {
        alert("Your browser does not support notifications.");
        return;
    }

    Notification.requestPermission().then(permission => {
        if (permission === "granted") {
            alert("Notifications enabled successfully!");
            checkReminders();
        } else {
            alert("Notification permission was not granted.");
        }
    });
}

// Send reminder 30 minutes before booking
function checkReminders() {

    if (!("Notification" in window) ||
        Notification.permission !== "granted") {
        return;
    }

    const bookings = getBookings();
    const now = new Date();

    bookings.forEach(booking => {

        if (booking.status === "cancelled") return;

        const bookingDate = new Date(
            `${booking.date}T${booking.time}`
        );

        const difference = bookingDate - now;

        const reminderKey = `reminder_sent_${booking.bookingId}`;

        if (
            difference > 0 &&
            difference <= 30 * 60 * 1000 &&
            !localStorage.getItem(reminderKey)
        ) {

            new Notification("Restaurant Reservation Reminder", {
                body: `Your reservation is at ${booking.time}. Seat: ${booking.seat}. Guests: ${booking.guests}.`,
            });

            localStorage.setItem(reminderKey, "true");
        }
    });
}

// Check every 30 seconds while the page is open
displayReminders();
checkReminders();

setInterval(checkReminders, 30000);