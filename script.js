// script.js - Booking Page

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("bookingForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const bookingData = {
      name: document.getElementById("name").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      address: document.getElementById("address").value,
      service: document.getElementById("service").value,
      message: document.getElementById("message").value
    };

    try {
      const response = await fetch("https://novaguard-backend.onrender.com/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData)
      });

      const result = await response.json();

      if(result.success){
        alert("Booking submitted successfully!");
        form.reset();
      } else {
        alert("Failed to submit booking. Try again.");
      }
    } catch (error) {
      console.error(error);
      alert("Error connecting to server.");
    }
  });
});
