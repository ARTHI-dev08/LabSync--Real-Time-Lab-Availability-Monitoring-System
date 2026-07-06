/* Calendar View Component - Display weekly schedule with calendar grid */

function createCalendarView(labName) {
    const schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    const labSchedules = schedules.filter(s => s.lab === labName);

    const rowLabels = ["1", "2", "3", "4", "5"];
    const sessionSlots = [
        { number: "1", label: "09:00-09:50", start: "09:00", end: "09:50" },
        { number: "2", label: "09:50-10:40", start: "09:50", end: "10:40" },
        { number: "3", label: "10:50-11:50", start: "10:50", end: "11:50" },
        { number: "4", label: "11:50-12:45", start: "11:50", end: "12:45" },
        { number: "5", label: "01:35-02:25 PM", start: "13:35", end: "14:25" },
        { number: "6", label: "02:25-03:20 PM", start: "14:25", end: "15:20" },
        { number: "7", label: "03:20-04:15 PM", start: "15:20", end: "16:15" }
    ];

    let calendarHTML = `
        <div class="calendar-grid">
            <div class="calendar-header">
                <div class="time-header">Day</div>
    `;

    // Add session headers
    sessionSlots.forEach(slot => {
        calendarHTML += `<div class="day-header">${slot.number}<br><span class="session-time">${slot.label}</span></div>`;
    });

    calendarHTML += `</div>`;

    // Add row labels 1-5 with session cells
    rowLabels.forEach((rowLabel) => {
        calendarHTML += `
            <div class="calendar-row">
                <div class="time-slot">${rowLabel}</div>
        `;

        sessionSlots.forEach((slot) => {
            const scheduled = labSchedules.find(s => s.day === rowLabel && s.period === slot.number);
            const className = scheduled ? "occupied" : "available";
            const start = scheduled ? scheduled.startTime : "";
            const end = scheduled ? scheduled.endTime : "";
            const title = scheduled ? `${scheduled.className} (${start}-${end})` : "Available";
            const cellContent = scheduled ? `<div class="calendar-cell-content"><strong>${scheduled.className}</strong><br>${start}-${end}</div>` : "";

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

function scheduleMatchesSlot(schedule, slot) {
    const startMinutes = timeStringToMinutes(schedule.startTime);
    const endMinutes = timeStringToMinutes(schedule.endTime);
    return (
        startMinutes >= timeStringToMinutes(slot.start) &&
        startMinutes < timeStringToMinutes(slot.end)
    ) || (
        endMinutes > timeStringToMinutes(slot.start) &&
        endMinutes <= timeStringToMinutes(slot.end)
    );
}

function timeStringToMinutes(timeString) {
    if (!timeString) return 0;
    const normalized = timeString.trim().toUpperCase();
    const ampmMatch = normalized.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/);
    if (!ampmMatch) {
        return 0;
    }
    let [, hour, minute, period] = ampmMatch;
    hour = Number(hour);
    minute = Number(minute);
    if (period === "AM" && hour === 12) {
        hour = 0;
    }
    if (period === "PM" && hour !== 12) {
        hour += 12;
    }
    return hour * 60 + minute;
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
        { number: "1", start: "09:00", end: "09:50" },
        { number: "2", start: "09:50", end: "10:40" },
        { number: "3", start: "10:50", end: "11:50" },
        { number: "4", start: "11:50", end: "12:45" },
        { number: "5", start: "13:35", end: "14:25" },
        { number: "6", start: "14:25", end: "15:20" },
        { number: "7", start: "15:20", end: "16:15" }
    ];

    let cellIndex = 0;
    rowLabels.forEach((rowLabel) => {
        sessionSlots.forEach((slot) => {
            if (cellIndex < cells.length) {
                const cell = cells[cellIndex];
                const scheduled = labSchedules.find(s => s.day === rowLabel && scheduleMatchesSlot(s, slot));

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
    const message = `
        Lab: ${scheduleEntry.lab}
        Class: ${scheduleEntry.className}
        Day: ${scheduleEntry.day}
        Time: ${scheduleEntry.startTime}-${scheduleEntry.endTime}
        Added by: ${scheduleEntry.addedBy}
    `;
    alert(message);
}
