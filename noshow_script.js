// noshow_table.js

const tbody = document.querySelector("#apptTable tbody");

// Get appointments from localStorage
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

// Render table
function renderTable() {
    tbody.innerHTML = "";

    if (appointments.length === 0) {
        tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;">No appointments found</td></tr>`;
        return;
    }

    appointments.forEach((appt, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${appt.firstname} ${appt.lastname}</td>
            <td>${appt.service}</td>
            <td>${appt.date}</td>
            <td>${appt.time}</td>
            <td>${appt.phone}</td>
            <td>${appt.email}</td>
            <td>${appt.status}</td>
            <td>
                <button class="confirm-btn" data-index="${index}">Confirm</button>
                <button class="cancel-btn" data-index="${index}">Cancel</button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Add event listeners
    document.querySelectorAll(".confirm-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = e.target.dataset.index;
            appointments[idx].status = "confirmed";
            localStorage.setItem("appointments", JSON.stringify(appointments));
            renderTable();
        });
    });

    document.querySelectorAll(".cancel-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const idx = e.target.dataset.index;
            appointments[idx].status = "cancelled";
            localStorage.setItem("appointments", JSON.stringify(appointments));
            renderTable();
        });
    });
}

// Initial render
renderTable();
