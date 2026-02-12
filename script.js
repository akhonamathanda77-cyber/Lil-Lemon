document.getElementById('button').addEventListener('click', function () {
    const formData = {
        first_name: document.getElementById('first_name').value,
        reservation_date: document.getElementById('reservation_date').value,
        reservation_slot: document.getElementById('reservation_slot').value,
    };

    // Requirement: Submit the data to your Django API
    fetch('/bookings', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
    })
    .then(response => {
        if (response.ok) {
            alert("Reservation Successful!");
            // Refresh the page to show the new booking in the list
            location.reload(); 
        } else {
            alert("Error: Duplicate booking or missing data.");
        }
    });
});