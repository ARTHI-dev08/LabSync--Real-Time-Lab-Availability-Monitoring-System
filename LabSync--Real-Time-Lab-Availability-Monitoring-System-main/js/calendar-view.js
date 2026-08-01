/* Calendar View Component - Display weekly schedule with calendar grid */

function createCalendarView(labName) {
    const schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    const labSchedules = schedules.filter(s => s.lab === labName);

    const rowLabels = ["1", "2", "3", "4", "5"];
    const sessionSlots = [
        { key: "slot1m", label: "SLOT 1", time: "(9:00-10:40)" },
        { key: "slot2m", label: "SLOT 2", time: "(10:45-12:45)" },
        { key: "slot1e", label: "SLOT 1", time: "(2:15-4:15)" },
        { key: "slot2e", label: "SLOT 2", time: "(4:20-6:00)" }
    ];

    let calendarHTML = `
        <div class="calendar-grid">
            <div class="calendar-header">
                <div class="time-header">DAY ORDER</div>
    `;

    sessionSlots.forEach(slot => {
        calendarHTML += `<div class="day-header">${slot.label}<br><span class="session-time">${slot.time}</span></div>`;
    });

    calendarHTML += `</div>`;

    rowLabels.forEach((rowLabel) => {
        calendarHTML += `
            <div class="calendar-row">
                <div class="time-slot">${rowLabel}</div>
        `;

        sessionSlots.forEach((slot) => {
            const scheduled = labSchedules.find(s => s.day === rowLabel && s.slot === slot.key);
            const className = scheduled ? "occupied" : "available";
            const title = scheduled
                ? `${scheduled.subjectCode || ""} ${scheduled.subjectName || ""} | ${scheduled.className || ""} | ${scheduled.staffIncharge || ""}`
                : "Available";
            const cellContent = scheduled
                ? `<div class="calendar-cell-content"><strong>${scheduled.subjectCode || ""}</strong><span>${scheduled.subjectName || ""}</span><small>${scheduled.className || ""}</small><small>${scheduled.staffIncharge || ""}</small></div>`
                : "";

            calendarHTML += `
                <div class="calendar-cell ${className}" title="${title}">
                    ${cellContent}
                </div>
            `;
        });

        calendarHTML += `</div>`;
    });

    calendarHTML += `</div>`;

    return calendarHTML;
}

function displayCalendarView(labName, containerId) {
    const container = document.getElementById(containerId);
    if (container) {
        container.innerHTML = createCalendarView(labName);
        attachCalendarCellListeners(labName, container);
    }
}

function attachCalendarCellListeners(labName, container) {
    if (!container) {
        container = document.getElementById("scheduleCalendarContainer");
    }

    if (!container) return;

    const cells = container.querySelectorAll(".calendar-cell");
    const schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    const labSchedules = schedules.filter(s => s.lab === labName);

    const rowLabels = ["1", "2", "3", "4", "5"];
    const sessionSlots = [
        "slot1m",
        "slot2m",
        "slot1e",
        "slot2e"
    ];

    let cellIndex = 0;
    rowLabels.forEach((rowLabel) => {
        sessionSlots.forEach((slotKey) => {
            if (cellIndex < cells.length) {
                const cell = cells[cellIndex];
                const scheduled = labSchedules.find(s => s.day === rowLabel && s.slot === slotKey);

                cell.addEventListener("click", () => {
                    if (scheduled) {
                        showClassDetails(scheduled);
                    }
                });

                cellIndex++;
            }
        });
    });
}

function showClassDetails(scheduleEntry) {
    const message = `Lab: ${scheduleEntry.lab}\nDay Order: ${scheduleEntry.day}\nSlot: ${scheduleEntry.slotLabel || scheduleEntry.slot}\nSubject Code: ${scheduleEntry.subjectCode || ""}\nSubject Name: ${scheduleEntry.subjectName || ""}\nClass: ${scheduleEntry.className || ""}\nStaff Incharge: ${scheduleEntry.staffIncharge || ""}\nAdded by: ${scheduleEntry.addedBy}`;
    alert(message);
}
