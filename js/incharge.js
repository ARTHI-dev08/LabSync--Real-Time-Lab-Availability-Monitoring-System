const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser || loggedInUser.role !== "LAB_INCHARGE") {
    window.location.href = "../frontend/index.html";
}

const labTitle = document.getElementById("labTitle");
labTitle.innerText = loggedInUser.lab;

// Initialize schedule form
document.addEventListener("DOMContentLoaded", () => {
    const formContainer = document.getElementById("scheduleFormContainer");
    formContainer.innerHTML = createScheduleForm(loggedInUser.lab, "LAB_INCHARGE");
    initializeScheduleForm(loggedInUser.lab, "LAB_INCHARGE", displayScheduledClasses);
    displayScheduledClasses();
    displayCalendarView(loggedInUser.lab, "calendarContainer");
});

const updateForm = document.getElementById("updateForm");

updateForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const labs = JSON.parse(localStorage.getItem("labs")) || [];

    const updatedLabs = labs.map((lab) => {
        if (lab.name === loggedInUser.lab) {
            return {
                ...lab,
                status: document.getElementById("status").value,
                systems: document.getElementById("systems").value,
                available: document.getElementById("availableSystems").value,
                currentClass: document.getElementById("currentClass").value,
                staff: document.getElementById("staffName").value,
            };
        }

        return lab;
    });

    localStorage.setItem("labs", JSON.stringify(updatedLabs));

    alert("Lab Status Updated Successfully");

});

function displayScheduledClasses() {
    const schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    const labSchedules = schedules.filter(s => s.lab === loggedInUser.lab);

    const tbody = document.getElementById("scheduledClassesBody");
    const noMsg = document.getElementById("noSchedulesMsg");

    if (labSchedules.length === 0) {
        tbody.innerHTML = "";
        noMsg.style.display = "block";
        return;
    }

    noMsg.style.display = "none";
    tbody.innerHTML = labSchedules.map(schedule => `
        <tr>
            <td>${schedule.day}</td>
            <td>${schedule.slotLabel || schedule.slot || ""}</td>
            <td>${schedule.subjectCode || ""}</td>
            <td>${schedule.subjectName || ""}</td>
            <td>${schedule.className || ""}</td>
            <td>${schedule.staffIncharge || ""}</td>
            <td>
                <button class="delete-btn" onclick="deleteSchedule(${schedule.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

/* LOGOUT */

const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", () => {
    const shouldLogout = window.confirm("Are you sure you want to logout?");
    if (!shouldLogout) return;
    localStorage.removeItem("loggedInUser");
    window.location.href = "../frontend/login.html";
});