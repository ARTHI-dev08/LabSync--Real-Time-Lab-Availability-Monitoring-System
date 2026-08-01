/* ADMIN CREDENTIALS */

function ensureDefaultUsers(){
    if(!localStorage.getItem("users")){
        const defaultUsers = [
            { username:"appleadmin", password:"apple123", role:"LAB_INCHARGE", lab:"Apple Lab" },
            { username:"awsadmin", password:"aws123", role:"LAB_INCHARGE", lab:"AWS Lab" },
            { username:"developer", password:"labsyncadmin", role:"DEVELOPER", lab:null }
        ];
        localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
}

ensureDefaultUsers();

const adminCredentials = {

    username:"developer",
    password:"labsyncadmin"

};

const adminLoginForm =
document.getElementById("adminLoginForm");

adminLoginForm.addEventListener("submit",(e)=>{

    e.preventDefault();

    const username =
    document.getElementById("adminUsername").value;

    const password =
    document.getElementById("adminPassword").value;

    if(
        username === adminCredentials.username &&
        password === adminCredentials.password
    ){

        const devUser = {
            username: adminCredentials.username,
            password: adminCredentials.password,
            role: "DEVELOPER",
            lab: null
        };

        localStorage.setItem(
            "loggedInUser",
            JSON.stringify(devUser)
        );

        alert("Developer Login Successful");

        // Return to homepage and show developer profile there
        window.location.href =
        "index.html";

    }
    else{

        alert("Invalid Admin Credentials");

    }

});