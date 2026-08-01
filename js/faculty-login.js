/* Faculty Login Handler */

const facultyLoginForm = document.getElementById("facultyLoginForm");

if (facultyLoginForm) {
    facultyLoginForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const validUser = users.find((user) => {
            return (
                user.username === username &&
                user.password === password &&
                user.role === "FACULTY"
            );
        });

        if (validUser) {
            localStorage.setItem("loggedInUser", JSON.stringify(validUser));
            alert("Login Successful");
            window.location.href = "../frontend/faculty.html";
        } else {
            alert("Invalid Username or Password");
        }
    });
}
