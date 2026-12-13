🍽️ Restaurant Seat Booking System

A simple web application that lets diners reserve their preferred table in advance, so weekend outings are not spoiled by long waits or by being given a seat they didn't want.

⚡ This project is front-end only. It does not require a database or any server-side connectivity to run.

📌 Problem Statement

Many people love to spend their weekends at restaurants, but they often arrive without knowing:

whether a table is available at all, and
whether the available table is the one they actually wanted (window side, family section, outdoor, quiet corner, etc.).

This leads to long waiting times, disappointment and a spoiled weekend.

💡 Solution

This project allows users to book a time slot and a preferred seating arrangement before they go. Because the table is already reserved, waiting time is reduced and customer satisfaction improves.

✨ Features
Browse restaurant details and seating options
Simple login to access the booking page
Choose date, time slot, number of guests and preferred seating
Slot/seat availability check so the same seat is not booked twice
Booking confirmation with a unique booking ID
Reminder for the upcoming reservation
No database, no backend setup. Just open and run
🧩 Modules
1. Home Page

The landing page of the application.

Restaurant introduction, photos, highlights and Menu card of the restaurant(if certain food is not available it mus state that it is not available when when the user chose it).
Overview of seating types (window, family, outdoor, couple, etc.)
Total Seats of the Restaurant
When selected navigate to Login 

2. Login Page

Controls access to the booking page.
Username/email and password fields
Input validation with clear error messages
Redirects to the Booking page after a successful login

3. Booking Page

The core module of the project.
Select date and time slot with food they want to eat.
Enter number of guests
Choose preferred seating arrangement(window, family, outdoor, couple, etc.)
Shows which slots/seats are available or already taken
Pays for their food item they chose.
Confirms the booking and displays a booking ID

4. Reminder Module
Helps users remember their reservation.
Shows upcoming booking details (date, time, seating, guests) and displays a reminder before the booking time.

🔄 Workflow
Home Page → Login → Booking Page → Booking Confirmed → Reminder → Enjoy your meal 🎉
🛠️ Tech Stack
Layer	Technology
Structure	HTML5
Styling	CSS3
Logic	JavaScript
Data	In-browser only (JavaScript variables / localStorage). No database used

Update this table if you use a framework such as React or Bootstrap.

📁 Project Structure
restaurant-booking
├── index.html        # Home page
├── login.html        # Login page
├── booking.html      # Booking page
├── reminder.html     # Reminder page
├── css/
│   └── style.css
├── js/
│   ├── login.js
│   ├── booking.js
│   └── reminder.js
├── images/
└── README.md
🚀 Getting Started

No installation, server or database setup is needed.

Download or clone the project:
bash
git clone https://github.com/<your-username>/restaurant-booking.git
Open the project folder.
Double-click index.html (or open it in any modern browser).

(Optional) Run with VS Code's Live Server extension for auto-reload during development.

🧪 Usage
Open the Home page and click Book a Table.
Log in with your credentials.
On the Booking page, choose date, time, guests and preferred seating.
Confirm the booking and note your booking ID.
Check the Reminder page for your upcoming reservation.
Browser reminders use the `spotCheckBookings` LocalStorage data and require the Reminder page to remain open.

⚠️ Limitations
Since there is no database, booking data is stored only in the browser (or lost on refresh if kept in memory), so it is not shared between users or devices.
Login is for demonstration purposes and is not production-grade security.
Reminders work only while the browser/page is available.

🔮 Future Enhancements
Add a backend and database for permanent, shared bookings
Email/SMS reminders
Interactive floor plan for choosing the exact table
Admin view for restaurant owners
Online payment / advance deposit
🤝 Contributing

Contributions are welcome! Fork the repo, create a feature branch, commit your changes and open a pull request.

📄 License

This project is licensed under the MIT License.

👤 Author

Your Name: Harshini
