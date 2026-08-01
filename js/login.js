function ensureDefaultUsers(){
    if(!localStorage.getItem("users")){
        const defaultUsers = [
            { username:"appleadmin", password:"apple123", role:"LAB_INCHARGE", lab:"Apple Lab" },
            { username:"awsadmin", password:"aws123", role:"LAB_INCHARGE", lab:"AWS Lab" },
            { username:"faculty1", password:"faculty", role:"FACULTY", lab:null },
            { username:"developer", password:"labsyncadmin", role:"DEVELOPER", lab:null }
        ];
        localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
}

ensureDefaultUsers();

let users;
try {
    users = JSON.parse(localStorage.getItem("users")) || [];
}
catch {
    ensureDefaultUsers();
    users = JSON.parse(localStorage.getItem("users")) || [];
}

const loginForm =
document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        const username =
        document.getElementById("username").value;

        const password =
        document.getElementById("password").value;

        const validUser =
        users.find((user)=>{

            return (
                user.username === username &&
                user.password === password
            );

        });

        if(validUser){

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(validUser)
            );

            alert("Login Successful");

            // Redirect based on role
            if (validUser.role === "LAB_INCHARGE") {
                window.location.href = "incharge.html";
            } else if (validUser.role === "FACULTY") {
                window.location.href = "faculty.html";
            } else if (validUser.role === "DEVELOPER") {
                window.location.href = "admin.html";
            } else {
                window.location.href = "index.html";
            }

        }
        else{

            alert("Invalid Username or Password");

        }

    });
}