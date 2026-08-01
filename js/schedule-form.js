/* Schedule Form Component - Reusable for Faculty and Incharge */

function createScheduleForm(labName, role) {
    const formHTML = `
        <form id="scheduleForm" class="schedule-form">
            <div class="input-group">
                <label for="classDay">Select Day Order</label>
                <select id="classDay" required>
                    <option value="">-- Choose Day Order --</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                </select>
            </div>

            <div class="input-group">
                <label for="classSlot">Select Slot</label>
                <select id="classSlot" required>
                    <option value="">-- Choose Slot --</option>
                    <option value="slot1m">SLOT 1 (9:00-10:40)</option>
                    <option value="slot2m">SLOT 2 (10:45-12:45)</option>
                    <option value="slot1e">SLOT 1 (2:15-4:15)</option>
                    <option value="slot2e">SLOT 2 (4:20-6:00)</option>
                </select>
                <small>Use the same slot names as the weekly calendar header.</small>
            </div>

            <div class="input-group">
                <label for="subjectCode">Subject Code</label>
                <input type="text" id="subjectCode" placeholder="e.g., CS201" required>
            </div>

            <div class="input-group">
                <label for="subjectName">Subject Name</label>
                <input type="text" id="subjectName" placeholder="e.g., Data Structures" required>
            </div>

            <div class="input-group">
                <label for="className">Class</label>
                <input type="text" id="className" placeholder="e.g., AI&DS - A" required>
            </div>

            <div class="input-group">
                <label for="staffIncharge">Staff Incharge</label>
                <input type="text" id="staffIncharge" placeholder="e.g., Dr. R. Kumar" required>
            </div>

            <button type="submit" class="primary-btn">
                Save Schedule
            </button>
        </form>
    `;

    return formHTML;
}

function initializeScheduleForm(labName, role, callback) {
    const form = document.getElementById("scheduleForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const day = document.getElementById("classDay").value;
        const slot = document.getElementById("classSlot").value;
        const subjectCode = document.getElementById("subjectCode").value.trim();
        const subjectName = document.getElementById("subjectName").value.trim();
        const className = document.getElementById("className").value.trim();
        const staffIncharge = document.getElementById("staffIncharge").value.trim();

        if (!day || !slot || !subjectCode || !subjectName || !className || !staffIncharge) {
            alert("Please fill all fields");
            return;
        }

        const slotMap = {
            slot1m: "SLOT 1 (9:00-10:40)",
            slot2m: "SLOT 2 (10:45-12:45)",
            slot1e: "SLOT 1 (2:15-4:15)",
            slot2e: "SLOT 2 (4:20-6:00)"
        };

        const slotLabel = slotMap[slot] || slot;
        const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser")) || {};

        let schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
        schedules = schedules.filter(schedule => !(schedule.lab === labName && schedule.day === day && schedule.slot === slot));

        const scheduleEntry = {
            id: Date.now(),
            lab: labName,
            day: day,
            slot: slot,
            slotLabel: slotLabel,
            subjectCode: subjectCode,
            subjectName: subjectName,
            className: className,
            staffIncharge: staffIncharge,
            role: role,
            addedBy: loggedInUser.username || "Unknown",
            createdAt: new Date().toISOString()
        };

        schedules.push(scheduleEntry);
        localStorage.setItem("labSchedules", JSON.stringify(schedules));

        const messageDiv = document.getElementById("scheduleMessage");
        if (messageDiv) {
            messageDiv.textContent = `✓ ${subjectCode} - ${subjectName} saved for Day ${day}, ${slotLabel}`;
            messageDiv.className = "message success";
            setTimeout(() => {
                messageDiv.textContent = "";
                messageDiv.className = "message";
            }, 3000);
        }

        form.reset();

        if (callback) callback();
    });
}

function displaySchedules(labName, role = null) {
    let schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    let labSchedules = schedules.filter(s => s.lab === labName);

    const tbody = document.getElementById("scheduledClassesBody");
    if (!tbody) return;

    if (labSchedules.length === 0) {
        const noMsg = document.getElementById("noSchedulesMsg");
        if (noMsg) noMsg.style.display = "block";
        return;
    }

    const noMsg = document.getElementById("noSchedulesMsg");
    if (noMsg) noMsg.style.display = "none";

    tbody.innerHTML = labSchedules.map(schedule => `
        <tr>
            <td>${schedule.lab}</td>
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

function deleteSchedule(scheduleId) {
    if (!confirm("Delete this schedule?")) return;

    let schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    schedules = schedules.filter(s => s.id !== scheduleId);
    localStorage.setItem("labSchedules", JSON.stringify(schedules));

    displayScheduledClasses();

    const labNameHeader = document.getElementById("labNameHeader");
    if (labNameHeader) {
        displaySchedules(labNameHeader.textContent);
    }
}
