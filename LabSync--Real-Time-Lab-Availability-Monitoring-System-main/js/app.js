const defaultLabs = [
{
name:"Apple Lab",
    status:"Available",
    incharge:"Dr.R.GOPI",
    contact:"9789855569",
    systems:40,
    available:18,
    currentClass:"No Class Running",
    staff:"-"
},


{
    name:"Artificial Intelligence Lab",
    status:"Occupied",
    incharge:"Vinoth",
    contact:"6379317398",
    systems:15,
    available:0,
    currentClass:"CS 501",
    staff:"Prof. Mark"

},

{
    name:"AR/VR Lab",
    status:"Occupied",
    incharge:"Vinoth",
    contact:"6379317398",
    systems:15,
    available:0,
    currentClass:"CS 501",
    staff:"Prof. Mark"
},

{
    name:"AWS Lab",
    status:"Available",
    incharge:"Sanjay",
    contact:"9876566666",
    systems:60,
    available:30,
    currentClass:"No Class Running",
    staff:"-"
},

{
    name:"Chemistry Lab",
    status:"Available",
    incharge:"Priya",
    contact:"9876543222",
    systems:20,
    available:10,
    currentClass:"No Class Running",
    staff:"-"
},

{
    name:"Physics Lab",
    status:"Occupied",
    incharge:"Karthik",
    contact:"9876543233",
    systems:25,
    available:0,
    currentClass:"Physics Practical",
    staff:"Dr. Kumar"
},

{
    name:"Cyber Security Lab",
    status:"Available",
    incharge:"Rahul",
    contact:"9876543244",
    systems:45,
    available:15,
    currentClass:"No Class Running",
    staff:"-"
},

{
    name:"Drone Lab",
    status:"Occupied",
    incharge:"David",
    contact:"9876543255",
    systems:18,
    available:0,
    currentClass:"Drone Workshop",
    staff:"Prof. Alex"
},

{
    name:"Intel Lab",
    status:"Available",
    incharge:"Meena",
    contact:"9876543266",
    systems:30,
    available:12,
    currentClass:"No Class Running",
    staff:"-"
},

{
    name:"Library",
    status:"Available",
    incharge:"Lakshmi",
    contact:"9876543277",
    systems:100,
    available:65,
    currentClass:"Open Reading",
    staff:"-"
},

{
    name:"Microsoft Lab",
    status:"Available",
    incharge:"John",
    contact:"9876543288",
    systems:50,
    available:22,
    currentClass:"No Class Running",
    staff:"-"
}

];
/* INITIALIZE LABS */

if(!localStorage.getItem("labs")){

    localStorage.setItem(
        "labs",
        JSON.stringify(defaultLabs)
    );

}

/* USERS */

function ensureDefaultUsers(){
    const defaultUsers = [
        { username:"appleadmin", password:"apple123", role:"LAB_INCHARGE", lab:"Apple Lab" },
        { username:"awsadmin", password:"aws123", role:"LAB_INCHARGE", lab:"AWS Lab" },
        { username:"faculty1", password:"faculty123", role:"FACULTY", lab:null },
        { username:"developer", password:"labsyncadmin", role:"DEVELOPER", lab:null }
    ];

    const stored = localStorage.getItem("users");
    if(!stored){
        localStorage.setItem("users", JSON.stringify(defaultUsers));
        return;
    }

    try {
        const parsed = JSON.parse(stored);
        if(!Array.isArray(parsed) || parsed.length === 0){
            localStorage.setItem("users", JSON.stringify(defaultUsers));
            return;
        }

        const hasDeveloper = parsed.some(u => u.role === "DEVELOPER" && u.username === "developer");
        const hasApple = parsed.some(u => u.username === "appleadmin");
        const hasAws = parsed.some(u => u.username === "awsadmin");

        if(!hasDeveloper || !hasApple || !hasAws){
            localStorage.setItem("users", JSON.stringify(defaultUsers));
        }
    }
    catch {
        localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
}

ensureDefaultUsers();

let labs =
JSON.parse(localStorage.getItem("labs"));

const users =
JSON.parse(localStorage.getItem("users"));

let loggedInUser =
JSON.parse(localStorage.getItem("loggedInUser"));

const labsContainer =
document.getElementById("labsContainer");

/* RENDER LABS */

function renderLabs(){

    labsContainer.innerHTML = "";

    labs.forEach((lab)=>{

        const card =
        document.createElement("div");

        card.classList.add("lab-card");

        const isLabIncharge =
            loggedInUser &&
            loggedInUser.role === "LAB_INCHARGE";

        const isOwnLab =
            isLabIncharge &&
            loggedInUser.lab === lab.name;

        card.innerHTML = `

            <div class="
            indicator
            ${lab.status === "Available"
            ? "green"
            : "red"}
            "></div>

            <h2>${lab.name}</h2>

            <p class="
            status
            ${lab.status === "Available"
            ? "available"
            : "occupied"}
            ">

                ${lab.status}

            </p>

            ${isOwnLab ? `
                <button class="lab-update-btn">
                    Update Lab
                </button>
            ` : ""}

        `;

        card.addEventListener("click",()=>{

            openDetails(lab);

        });

        if(isOwnLab){
            const updateBtn =
            card.querySelector('.lab-update-btn');
            if(updateBtn){
                updateBtn.addEventListener("click",(e)=>{
                    e.stopPropagation();
                    openEditModal(lab.name);
                });
            }
        }

        labsContainer.appendChild(card);

    });

}

renderLabs();
/* =========================================
   LOGIN SYSTEM
========================================= */

const loginBtn =
document.getElementById("loginBtn");

const loginModal =
document.getElementById("loginModal");

const loginForm =
document.getElementById("loginForm");

let selectedRole = null;

/* OPEN LOGIN MODAL */

/* OPEN LOGIN MODAL */

if(loginBtn){

    loginBtn.addEventListener("click",()=>{

        resetLoginModal();

        loginModal.classList.remove(
            "hidden"
        );

    });

}

/* CLOSE LOGIN MODAL */

document.getElementById("closeLoginBtn")
.addEventListener("click",()=>{

    loginModal.classList.add("hidden");
    // reset state so options reappear next time
    resetLoginModal();

});

/* ROLE SELECTION */

document.getElementById("labLoginBtn")
.addEventListener("click",()=>{

    selectedRole = "LAB_INCHARGE";

    const devBtn = document.getElementById("developerLoginBtn");
    const facultyBtn = document.getElementById("facultyLoginBtn");
    if(devBtn) devBtn.style.display = "none";
    if(facultyBtn) facultyBtn.style.display = "none";
    loginForm.classList.remove("hidden");
    const u = document.getElementById("username");
    if(u) u.placeholder = "Lab Incharge Username";

});

document.getElementById("facultyLoginBtn")
.addEventListener("click",()=>{

    selectedRole = "FACULTY";

    const devBtn = document.getElementById("developerLoginBtn");
    const labBtn = document.getElementById("labLoginBtn");
    if(devBtn) devBtn.style.display = "none";
    if(labBtn) labBtn.style.display = "none";
    loginForm.classList.remove("hidden");
    const u = document.getElementById("username");
    if(u) u.placeholder = "Faculty Username";

});

document.getElementById("developerLoginBtn")
.addEventListener("click",()=>{

    selectedRole = "DEVELOPER";

    const labBtn = document.getElementById("labLoginBtn");
    const facultyBtn = document.getElementById("facultyLoginBtn");
    if(labBtn) labBtn.style.display = "none";
    if(facultyBtn) facultyBtn.style.display = "none";
    loginForm.classList.remove("hidden");
    const u = document.getElementById("username");
    if(u) u.placeholder = "Developer Username";

});

/* reset function for login modal state */
function resetLoginModal(){
    selectedRole = null;
    if(loginForm) loginForm.classList.add("hidden");
    const labBtn = document.getElementById("labLoginBtn");
    const devBtn = document.getElementById("developerLoginBtn");
    if(labBtn) labBtn.style.display = "inline-block";
    if(devBtn) devBtn.style.display = "inline-block";
    const u = document.getElementById("username");
    const p = document.getElementById("password");
    if(u) { u.value = ""; u.placeholder = "Username"; }
    if(p) { p.value = ""; p.placeholder = "Password"; }
}

/* LOGIN SUBMIT */

/* =========================================
   LOGIN SUBMIT
========================================= */

loginForm.addEventListener(
"submit",(e)=>{

    e.preventDefault();

    const username =
    document.getElementById(
        "username"
    ).value;

    const password =
    document.getElementById(
        "password"
    ).value;

    const validUser =
    users.find((user)=>{

        return (

            user.username === username &&
            user.password === password &&
            user.role === selectedRole

        );

    });

    if(!selectedRole){
        alert("Please select a role (Lab Incharge or Developer) before logging in.");
        return;
    }

    if(validUser){

        localStorage.setItem(

            "loggedInUser",

            JSON.stringify(validUser)

        );

        loggedInUser = validUser;

        if (selectedRole === "LAB_INCHARGE") {
            loginModal.classList.add("hidden");
            resetLoginModal();
            renderNavbar();
            renderLabs();
            alert("Login Successful. You can now update your assigned lab from the dashboard.");
        } else if (selectedRole === "FACULTY") {
            alert("Login Successful");
            window.location.href = "faculty.html";
        } else if (selectedRole === "DEVELOPER") {
            alert("Login Successful");
            window.location.href = "admin.html";
        } else {
            location.reload();
        }

    }

    else{

        alert(
            `Invalid ${selectedRole} Credentials`
        );

    }

});

/* NAVBAR */

/* =========================================
   NAVBAR ROLE VIEW
========================================= */

/* =========================================
   ROLE BASED NAVBAR
========================================= */

const navRight =
document.getElementById("navRight");

function renderNavbar(){
    if(!loggedInUser){
        return;
    }

    /* LAB INCHARGE */
    if(
        loggedInUser.role ===
        "LAB_INCHARGE"
    ){

        navRight.innerHTML = `

            <button id="logoutBtn" class="nav-action-btn">

                Logout

            </button>

        `;

    }

    /* DEVELOPER */

    else if(
        loggedInUser.role ===
        "DEVELOPER"
    ){

        navRight.innerHTML = `

            <button id="profileBtn" class="nav-action-btn">

                Developer

            </button>

            <button id="logoutBtn" class="nav-action-btn">

                Logout

            </button>

        `;

        document
        .getElementById("profileBtn")
        .addEventListener("click",()=>{

            window.location.href =
            "admin.html";

        });

    }

    /* FACULTY */
    else if (
        loggedInUser.role ===
        "FACULTY"
    ) {
        navRight.innerHTML = `

            <button id="facultyPanelBtn" class="nav-action-btn">

                Faculty Panel

            </button>

            <button id="logoutBtn" class="nav-action-btn">

                Logout

            </button>

        `;

        document
        .getElementById("facultyPanelBtn")
        .addEventListener("click",()=>{

            window.location.href =
            "faculty.html";

        });
    }

    /* LOGOUT */

    document
    .getElementById("logoutBtn")
    .addEventListener("click",()=>{

        const shouldLogout = window.confirm("Are you sure you want to logout?");
        if (!shouldLogout) return;

        localStorage.removeItem(
            "loggedInUser"
        );

        location.reload();

    });

}

renderNavbar();

/* DETAILS MODAL */

function openDetails(lab){

    document.getElementById("labName")
    .innerText = lab.name;

    document.getElementById("labStatus")
    .innerText = lab.status;

    document.getElementById("labIncharge")
    .innerText = lab.incharge;

    document.getElementById("labContact")
    .innerText = lab.contact;

    document.getElementById("labSystems")
    .innerText = lab.systems;

    document.getElementById("availableSystems")
    .innerText = lab.available;

    document.getElementById("currentClass")
    .innerText = lab.currentClass;

    document.getElementById("staffName")
    .innerText = lab.staff;

    document.getElementById("detailsModal")
    .classList.remove("hidden");

    // Add schedule button listener
    const viewScheduleBtn = document.getElementById("viewScheduleBtn");
    if (viewScheduleBtn) {
        viewScheduleBtn.addEventListener("click", () => {
            openScheduleModal(lab.name);
        });
    }
}

/* SCHEDULE MODAL */

function openScheduleModal(labName) {
    document.getElementById("scheduleLabName").innerText = labName;
    const calendarContainer = document.getElementById("scheduleCalendarContainer");
    if (calendarContainer) {
        calendarContainer.innerHTML = createCalendarView(labName);
        attachCalendarCellListeners(labName, calendarContainer);
    }
    document.getElementById("scheduleModal").classList.remove("hidden");
}

document.getElementById("closeScheduleBtn")?.addEventListener("click",()=>{
    document.getElementById("scheduleModal").classList.add("hidden");
});

document.getElementById("closeDetailsBtn")
.addEventListener("click",()=>{

    document.getElementById("detailsModal")
    .classList.add("hidden");

});

/* EDIT MODAL */

let currentEditingLab = null;

function openEditModal(labName){

    currentEditingLab = labName;

    const lab = labs.find((item) => item.name === labName);
    if (lab) {
        const editStatus = document.getElementById("editStatus");
        const editSystems = document.getElementById("editSystems");
        const editAvailableSystems = document.getElementById("editAvailableSystems");
        const editClass = document.getElementById("editClass");
        const editStaff = document.getElementById("editStaff");

        if (editStatus) editStatus.value = lab.status;
        if (editSystems) editSystems.value = lab.systems;
        if (editAvailableSystems) editAvailableSystems.value = lab.available;
        if (editClass) editClass.value = lab.currentClass;
        if (editStaff) editStaff.value = lab.staff;
    }

    document.getElementById("editModal")
    .classList.remove("hidden");

}

document.getElementById("closeEditBtn")
.addEventListener("click",()=>{

    document.getElementById("editModal")
    .classList.add("hidden");

});

/* UPDATE LAB */

document.getElementById("editForm")
.addEventListener("submit",(e)=>{

    e.preventDefault();

    labs = labs.map((lab)=>{

        if(lab.name === currentEditingLab){

            return {

                ...lab,

                status:
                document.getElementById("editStatus").value,

                systems:
                document.getElementById("editSystems").value,

                available:
                document.getElementById("editAvailableSystems").value,

                currentClass:
                document.getElementById("editClass").value,

                staff:
                document.getElementById("editStaff").value

            };

        }

        return lab;

    });

    localStorage.setItem(
        "labs",
        JSON.stringify(labs)
    );

    document.getElementById("editModal")
    .classList.add("hidden");

    renderLabs();

});