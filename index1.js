document.getElementById("form").addEventListener("submit", function(event) {
    event.preventDefault();

    const firstname = document.getElementById("firstname").value;
    const lastname  = document.getElementById("lastname").value;
    const service   = document.getElementById("service").value;
    const phone     = document.getElementById("phone").value;
    const email     = document.getElementById("email").value;
    const date      = document.getElementById("date").value;
    const time      = document.getElementById("time").value;
    const message   = document.getElementById("message").value;

    const newAppointment = {
        id: Date.now(),
        firstname,
        lastname,
        service,
        phone,
        email,
        date,
        time,
        message,
        status: "pending"
    };

    // read old data
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    // add new one
    appointments.push(newAppointment);

    // save back
    localStorage.setItem("appointments", JSON.stringify(appointments));

    alert("Appointment saved!");
});
