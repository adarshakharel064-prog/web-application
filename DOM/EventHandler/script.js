
// ========================================
// 1. BACKGROUND COLOR CHANGE
// ========================================

// Select the first button using its ID
const bin = document.getElementById("mybin");

// Select the second button using its ID
const binchange = document.getElementById("mybinchange");

// Add click event to the first button
bin.addEventListener("click", function() {

    // Change background color to light blue
    document.body.style.backgroundColor = "lightblue";

    // Display message in console
    console.log("Button was clicked");

});

// Add click event to the second button
binchange.addEventListener("click", function() {

    // Revert background color to white
    document.body.style.backgroundColor = "white";

    // Display message in console
    console.log("Background reverted");

});


// ========================================
// 2. MESSAGE SENDING
// ========================================

// Select input field
const input = document.getElementById("myInput");

// Select Send button
const button = document.getElementById("myButton");

// Select result paragraph
const result = document.getElementById("result");

// Create a function to send the message
function sendMessage() {

    // Check if input is not empty
    if (input.value.trim() !== "") {

        // Display the entered message
        result.innerText = "Sent: " + input.value;

        // Change text color to green
        result.style.color = "green";

        // Clear input field
        input.value = "";

    }

}

// Add keyboard event to input field
input.addEventListener("keydown", function(e) {

    // Check if Enter key is pressed
    if (e.key == "Enter") {

        // Call sendMessage function
        sendMessage();

    }

});

// Add click event to Send button
button.addEventListener("click", function() {

    // Call sendMessage function
    sendMessage();

});


// ========================================
// 3. MAGIC BUTTON
// ========================================

// Select magic button using its ID
const btnn = document.getElementById("magicBtn");

// Array containing random messages
const messages = [
    "Too Slow! 😈",
    "Over Here! 👋",
    "Missed Me! 💨",
    "Almost! 🤏",
    "Try Again! 😂"
];

// Add click event to magic button
btnn.addEventListener("click", function() {

    // Generate a random index
    const randomIndex = Math.floor(Math.random() * messages.length);

    // Display random index in console
    console.log(randomIndex);

    // Change button text randomly
    btnn.innerText = messages[randomIndex];

    // Change button background color randomly
    btnn.style.backgroundColor = getRandomColor();

});

// Function to generate random colors
function getRandomColor() {

    // Array containing different colors
    const colors = [
        "#ff4757",
        "#2ed573",
        "#1e90ff",
        "#ffa502"
    ];

    // Select and return a random color
    return colors[Math.floor(Math.random() * colors.length)];

}
