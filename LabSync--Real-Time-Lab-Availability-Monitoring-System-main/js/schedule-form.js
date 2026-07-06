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
                <label for="classPeriod">Select Period</label>
                <select id="classPeriod" required>
                    <option value="">-- Choose Period --</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                </select>
                <small>Period 1 = 09:00-09:50, 2 = 09:50-10:40, 3 = 10:50-11:50, 4 = 11:50-12:45, 5 = 01:35-02:25 PM, 6 = 02:25-03:20 PM, 7 = 03:20-04:15 PM</small>
            </div>

            <div class="input-group">
                <label for="className">Class Name</label>
                <input 
                type="text" 
                id="className" 
                placeholder="e.g., CS 501, Data Structures Lab"
                required>
            </div>

            <button type="submit" class="primary-btn">
                Add to Schedule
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
        const period = document.getElementById("classPeriod").value;
        const className = document.getElementById("className").value;

        if (!day || !period || !className) {
            alert("Please fill all fields");
            return;
        }

        const periodMap = {
            "1": { startTime: "09:00 AM", endTime: "09:50 AM" },
            "2": { startTime: "09:50 AM", endTime: "10:40 AM" },
            "3": { startTime: "10:50 AM", endTime: "11:50 AM" },
            "4": { startTime: "11:50 AM", endTime: "12:45 PM" },
            "5": { startTime: "01:35 PM", endTime: "02:25 PM" },
            "6": { startTime: "02:25 PM", endTime: "03:20 PM" },
            "7": { startTime: "03:20 PM", endTime: "04:15 PM" }
        };

        const { startTime, endTime } = periodMap[period] || {};
        if (!startTime || !endTime) {
            alert("Please select a valid period.");
            return;
        }

        // Create schedule entry
        const scheduleEntry = {
            id: Date.now(),
            lab: labName,
            day: day,
            period: period,
            startTime: startTime,
            endTime: endTime,
            className: className,
            role: role,
            addedBy: JSON.parse(localStorage.getItem("loggedInUser")).username,
            createdAt: new Date().toISOString()
        };

        // Save to localStorage
        let schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
        schedules.push(scheduleEntry);
        localStorage.setItem("labSchedules", JSON.stringify(schedules));

        // Show success message
        const messageDiv = document.getElementById("scheduleMessage");
        if (messageDiv) {
            messageDiv.textContent = `✓ ${className} scheduled for ${day}, ${startTime} - ${endTime}`;
            messageDiv.className = "message success";
            setTimeout(() => {
                messageDiv.textContent = "";
                messageDiv.className = "message";
            }, 3000);
        }

        // Reset form
        form.reset();

        // Call callback if provided
        if (callback) callback();
    });
}

function displaySchedules(labName, role = null) {
    let schedules = JSON.parse(localStorage.getItem("labSchedules")) || [];
    
    // Filter schedules for this lab
    let labSchedules = schedules.filter(s => s.lab === labName);

    // If role is provided, also show role-specific schedules
    if (role) {
        // Show all schedules for this lab
    }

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
            <td>${schedule.startTime}-${schedule.endTime}</td>
            <td>${schedule.className}</td>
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

    // Refresh display on the current page
    displayScheduledClasses();

    // If the current page is a lab-specific schedule view, refresh that too
    const labNameHeader = document.getElementById("labNameHeader");
    if (labNameHeader) {
        displaySchedules(labNameHeader.textContent);
    }
}
