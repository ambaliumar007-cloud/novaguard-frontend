// admin.js - Admin Page

document.addEventListener("DOMContentLoaded", async () => {
  const bookingsContainer = document.getElementById("bookingsContainer");

  try {
    const response = await fetch("https://novaguard-backend.onrender.com/api/get-bookings");
    const result = await response.json();

    if(result.success){
      const bookings = result.bookings;

      if(bookings.length === 0){
        bookingsContainer.innerHTML = "<p>No bookings yet.</p>";
      } else {
        bookingsContainer.innerHTML = "";
        bookings.forEach((booking, index) => {
          const bookingElement = document.createElement("div");
          bookingElement.classList.add("booking");
          bookingElement.innerHTML = `
            <h3>Booking #${index + 1}</h3>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Phone:</strong> ${booking.phone}</p>
            <p><strong>Email:</strong> ${booking.email}</p>
            <p><strong>Address:</strong> ${booking.address}</p>
            <p><strong>Service:</strong> ${booking.service}</p>
            <p><strong>Message:</strong> ${booking.message}</p>
            <p><strong>Time:</strong> ${new Date(booking.timestamp).toLocaleString()}</p>
            <hr>
          `;
          bookingsContainer.appendChild(bookingElement);
        });
      }
    } else {
      bookingsContainer.innerHTML = "<p>Failed to fetch bookings.</p>";
    }
  } catch (error) {
    console.error(error);
    bookingsContainer.innerHTML = "<p>Error connecting to server.</p>";
  }
});
