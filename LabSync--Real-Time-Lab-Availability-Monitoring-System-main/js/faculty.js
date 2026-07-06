/* Faculty Panel Handler */

const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

if (!loggedInUser || loggedInUser.role !== "FACULTY") {
    window.location.href = "login.html";
}

const labs = [
    "Apple Lab",
    "Artificial Intelligence Lab",
    "AR/VR Lab",
    "AWS Lab",
    "Chemistry Lab",
    "Physics Lab",
    "Cyber Security Lab",
    "Drone Lab",
    "Intel Lab",
    "Library",
    "Microsoft Lab"
];

const selectedLabs = new Set();

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("facultyName").textContent = loggedInUser.username;

    // Populate lab list
    const labList = document.getElementById("labList");
    labs.forEach(lab => {
        const label = document.createElement("label");
        label.className = "lab-checkbox";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.value = lab;
        input.addEventListener("change", (e) => {
            if (e.target.checked) {
                selectedLabs.add(lab);
            } else {
                selectedLabs.delete(lab);
            }
            updateFormDisplay();
        });

        label.appendChild(input);
        label.appendChild(document.createTextNode(lab));
        labList.appendChild(label);
    });

    // Home button
    const homeBtn = document.getElementById("homeBtn");
    if (homeBtn) {
        homeBtn.addEventListener("click", () => {
            window.location.href = "index.html";
        });
    }

    // Logout button
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
    });

    // Update Schedule button
    document.getElementById("updateScheduleBtn").addEventListener("click", () => {
        if (selectedLabs.size > 0) {
            displayFormForSelectedLabs();
        }
    });

    displayScheduledClasses();
    const savedLabs = getFacultyLabs();
    if (savedLabs.length > 0) {
        displayFacultyCalendars(savedLabs);
    }
});

function getFacultyLabs() {
    const schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    const mySchedules = schedules.filter(s => s.addedBy === loggedInUser.username && s.role === "FACULTY");
    return Array.from(new Set(mySchedules.map(s => s.lab)));
}

function updateFormDisplay() {
    const btn = document.getElementById("updateScheduleBtn");
    btn.disabled = selectedLabs.size === 0;
}

function displayFormForSelectedLabs() {
    const container = document.getElementById("scheduleFormContainer");
    const labsArray = Array.from(selectedLabs);

    let html = `<div class="labs-info">Scheduling for: <strong>${labsArray.join(", ")}</strong></div>`;
    html += createScheduleForm(labsArray[0], "FACULTY");

    container.innerHTML = html;

    initializeScheduleForm(labsArray[0], "FACULTY", () => {
        displayScheduledClasses();
        displayFacultyCalendars(labsArray);
        const form = document.getElementById("scheduleForm");
        if (form) {
            form.reset();
        }
    });
    displayFacultyCalendars(labsArray);
}

function displayScheduledClasses() {
    const schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    const username = loggedInUser.username;

    // Get all schedules added by this faculty
    const mySchedules = schedules.filter(s => s.addedBy === username && s.role === "FACULTY");

    const tbody = document.getElementById("scheduledClassesBody");
    const noMsg = document.getElementById("noSchedulesMsg");

    if (mySchedules.length === 0) {
        tbody.innerHTML = "";
        noMsg.style.display = "block";
        return;
    }

    noMsg.style.display = "none";
    tbody.innerHTML = mySchedules.map(schedule => {
        const start = schedule.startTime || (schedule.time ? schedule.time.split("-")[0] : "");
        const end = schedule.endTime || (schedule.time ? schedule.time.split("-")[1] : "");
        return `
        <tr>
            <td>${schedule.lab}</td>
            <td>${schedule.day}</td>
            <td>${start}${end ? `-${end}` : ""}</td>
            <td>${schedule.className}</td>
            <td>
                <button class="delete-btn" onclick="deleteSchedule(${schedule.id})">
                    Delete
                </button>
            </td>
        </tr>
    `;
    }).join("");
    if (selectedLabs.size > 0) {
        displayFacultyCalendars(Array.from(selectedLabs));
    }
}

function displayFacultyCalendars(labsArray) {
    const calendarContainer = document.getElementById("calendarContainer");
    if (!calendarContainer) return;

    if (!labsArray || labsArray.length === 0) {
        calendarContainer.innerHTML = "";
        return;
    }

    calendarContainer.innerHTML = labsArray.map(labName => `
        <div class="lab-calendar-block">
            <h3>${labName}</h3>
            <div id="calendar-${labName.replace(/\s+/g, "-")}"></div>
        </div>
    `).join("");

    labsArray.forEach(labName => {
        const targetId = `calendar-${labName.replace(/\s+/g, "-")}`;
        displayCalendarView(labName, targetId);
    });
}
