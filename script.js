// Step 1: Define flight and hotel objects
    const flight = {
      flightNumber: "AI202",
      departure: "New York",
      arrival: "London",
      time: "10:00 AM"
    };

    const hotel = {
      hotelName: "The Grand London",
      checkIn: "2025-10-01",
      checkOut: "2025-10-05"
    };

    // Step 4: Function using Rest Parameters
    function addTravelers(...names) {
      return names;
    }

    // Step 5: Function to generate confirmation receipt
    function generateReceipt(booking, travelers) {
      const {
        flight: { flightNumber, departure, arrival, time },
        hotel
      } = booking;

      return `
        ✈️ Flight Booking Confirmation:
        Flight Number: ${flightNumber}
        From: ${departure}
        To: ${arrival}
        Time: ${time}

        🏨 Hotel Booking:
        Hotel: ${hotel?.hotelName || "Not Booked"}
        Check-In: ${hotel?.checkIn || "N/A"}
        Check-Out: ${hotel?.checkOut || "N/A"}

        👥 Travelers: ${travelers.join(", ")}

        ✅ Thank you for booking with us!
      `;
    }

    // Step 3: Merge flight and hotel into one booking object
    function createFullBooking() {
      const booking = { flight, hotel };

      const travelers = addTravelers("Alice", "Bob", "Charlie");
      const receipt = generateReceipt(booking, travelers);

      document.getElementById("output").textContent = receipt;
    }

    // Step 6: Handle booking with only flight using optional chaining
    function createFlightOnlyBooking() {
      const booking = { flight }; // no hotel

      const travelers = addTravelers("David", "Emma");
      const receipt = generateReceipt(booking, travelers);

      document.getElementById("output").textContent = receipt;
    }