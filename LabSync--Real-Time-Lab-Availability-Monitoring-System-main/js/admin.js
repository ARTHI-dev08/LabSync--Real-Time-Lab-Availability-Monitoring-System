/* =========================================
   DEVELOPER ACCESS PROTECTION
========================================= */

const loggedInUser =
JSON.parse(
    localStorage.getItem("loggedInUser")
);

if(
    !loggedInUser ||
    loggedInUser.role !== "DEVELOPER"
){

    window.location.href =
    "index.html";

}

/* =========================================
   INITIAL USERS
========================================= */

if(!localStorage.getItem("users")){

    const defaultUsers = [

        {
            username:"appleadmin",
            password:"apple123",
            role:"LAB_INCHARGE",
            lab:"Apple Lab"
        },

        {
            username:"awsadmin",
            password:"aws123",
            role:"LAB_INCHARGE",
            lab:"AWS Lab"
        },

        {
            username:"developer",
            password:"labsyncadmin",
            role:"DEVELOPER",
            lab:null
        }

    ];

    localStorage.setItem(
        "users",
        JSON.stringify(defaultUsers)
    );

}

/* =========================================
   GET USERS
========================================= */

let users =
JSON.parse(
    localStorage.getItem("users")
);

const usersTableBody =
document.getElementById("usersTableBody");
let editingIndex = null;
const submitButton = document.querySelector("#adminForm button[type='submit']");

/* =========================================
   RENDER USERS TABLE
========================================= */

function renderUsers(){

    usersTableBody.innerHTML = "";

    users.forEach((user,index)=>{

        /* Skip Developer Row */

        if(user.role === "DEVELOPER"){
            return;
        }

        const row =
        document.createElement("tr");

        row.innerHTML = `

            <td>${user.username}</td>

            <td>${user.role === "LAB_INCHARGE" ? "Lab Incharge" : "Faculty"}</td>

            <td>${user.lab || "-"}</td>

            <td>

                <button
                class="edit-btn"
                onclick="editUser(${index})">

                    Edit

                </button>

                <button
                class="delete-btn"
                onclick="deleteUser(${index})">

                    Remove

                </button>

            </td>

        `;

        usersTableBody.appendChild(row);

    });

}

renderUsers();

/* =========================================
   CREATE LAB INCHARGE ACCOUNT
========================================= */

const adminForm =
document.getElementById("adminForm");

const roleSelect = document.getElementById("roleSelect");
const labSelectGroup = document.getElementById("labSelectGroup");

// Show/hide lab select based on role
roleSelect.addEventListener("change", (e) => {
    if (e.target.value === "LAB_INCHARGE") {
        labSelectGroup.style.display = "block";
    } else {
        labSelectGroup.style.display = "none";
    }
});

adminForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const username =
    document.getElementById("username").value.trim();

    const password =
    document.getElementById("password").value.trim();

    const role = document.getElementById("roleSelect").value;

    const lab = role === "LAB_INCHARGE" ? 
    document.getElementById("labSelect").value : null;

    if(!username || !password){
        alert("Username and password are required.");
        return;
    }

    if(editingIndex === null){
        /* CHECK DUPLICATE USERNAME */
        const existingUser =
        users.find((user)=> user.username === username);

        if(existingUser){
            alert("Username already exists");
            return;
        }

        /* CHECK LAB ALREADY ASSIGNED (only for incharge) */
        if (role === "LAB_INCHARGE") {
            const labAssigned =
            users.find((user)=> user.role === "LAB_INCHARGE" && user.lab === lab);

            if(labAssigned){
                alert(
                    "This lab already has an incharge"
                );
                return;
            }
        }

        /* CREATE USER */
        const newUser = {
            username,
            password,
            role,
            lab
        };

        users.push(newUser);

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        renderUsers();

        alert(
            role === "LAB_INCHARGE" ? 
            "Lab Incharge Account Created" : 
            "Faculty Account Created"
        );

        adminForm.reset();
        roleSelect.dispatchEvent(new Event("change"));
    }
    else{
        const user = users[editingIndex];
        if(!user){
            alert("Account not found.");
            editingIndex = null;
            submitButton.textContent = "Create Account";
            adminForm.reset();
            return;
        }

        const duplicateUser =
        users.find((u, idx)=> idx !== editingIndex && u.username === username);
        if(duplicateUser){
            alert("Username already exists");
            return;
        }

        if (role === "LAB_INCHARGE") {
            const duplicateLab =
            users.find((u, idx)=> idx !== editingIndex && u.role === "LAB_INCHARGE" && u.lab === lab);
            if(duplicateLab){
                alert("This lab already has an incharge");
                return;
            }
        }

        user.username = username;
        user.password = password;
        user.role = role;
        user.lab = lab;

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        renderUsers();

        alert("Account Updated");

        editingIndex = null;
        submitButton.textContent = "Create Account";
        adminForm.reset();
        roleSelect.dispatchEvent(new Event("change"));
    }

});

/* =========================================
   REMOVE ACCESS
========================================= */

function deleteUser(index){

    const confirmDelete =
    confirm(
        "Remove this lab access?"
    );

    if(!confirmDelete){
        return;
    }

    users.splice(index,1);

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

    renderUsers();

}

function editUser(index){
    const user = users[index];
    if(!user){
        alert("Unable to find that account.");
        return;
    }

    editingIndex = index;
    document.getElementById("roleSelect").value = user.role;
    document.getElementById("username").value = user.username;
    document.getElementById("password").value = user.password;
    if (user.role === "LAB_INCHARGE") {
        document.getElementById("labSelect").value = user.lab;
    }
    submitButton.textContent = "Update Account";
    document.getElementById("roleSelect").dispatchEvent(new Event("change"));
    document.getElementById("username").focus();
}

/* =========================================
   BACK TO HOME
========================================= */

const homeBtn =
document.getElementById("homeBtn");

if(homeBtn){

    homeBtn.addEventListener("click",()=>{

        window.location.href =
        "index.html";

    });

}

/* =========================================
   LOGOUT
========================================= */

const logoutBtn =
document.getElementById("logoutBtn");

if(logoutBtn){

    logoutBtn.addEventListener("click",()=>{

        const shouldLogout = window.confirm("Are you sure you want to logout?");
        if (!shouldLogout) return;

        localStorage.removeItem(
            "loggedInUser"
        );

        window.location.href =
        "index.html";

    });
}

