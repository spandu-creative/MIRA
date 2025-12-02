document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.querySelector("#apptTable tbody");

    // Load multiple appointments from LocalStorage
    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    function render() {
        tableBody.innerHTML = "";

        appointments.forEach(appt => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${appt.firstname} ${appt.lastname}</td>
                <td>${appt.service}</td>
                <td>${appt.date}</td>
                <td>${appt.time}</td>
                <td>${appt.phone}</td>
                <td>${appt.email}</td>
                <td class="${appt.status}">${appt.status}</td>
                <td>
                    <button class="confirm" data-id="${appt.id}">Confirm</button>
                    <button class="cancel" data-id="${appt.id}">Cancel</button>
                    <button class="noshow" data-id="${appt.id}">No-Show</button>
                    <button class="send" data-id="${appt.id}">Send Reminder</button>
                </td>
            `;

            tableBody.appendChild(row);
        });
    }

    // Button actions
    document.addEventListener("click", (e) => {
        const id = e.target.dataset.id;
        if (!id) return;

        appointments = appointments.map(appt => {
            if (appt.id == id) {
                if (e.target.classList.contains("confirm")) appt.status = "confirmed";
                if (e.target.classList.contains("cancel")) appt.status = "cancelled";
                if (e.target.classList.contains("noshow")) appt.status = "noshow";
            }
            return appt;
        });

        localStorage.setItem("appointments", JSON.stringify(appointments));
        render();
    });

    render();
});
