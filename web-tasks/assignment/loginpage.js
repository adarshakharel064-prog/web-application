
let container = document.getElementById("loginContainer");

let form = document.getElementById("loginForm");


form.addEventListener("submit", function(event) {

    // Stop page reload
    event.preventDefault();

    // Hide the login page
    container.style.display = "none";

    console.log("Form submitted successfully!");

});

// Hide form when clicking outside it
document.addEventListener("click", function(event) {

    if (!container.contains(event.target)) {
        container.style.display = "none";
    }

});
