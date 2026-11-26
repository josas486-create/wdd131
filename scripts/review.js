// Get the previous review count
let reviewCount = Number(localStorage.getItem("reviewCount")) || 0;

// Increase the count after a successful form submission
reviewCount++;

// Save the updated count
localStorage.setItem("reviewCount", reviewCount);

// Display the review count
document.querySelector("#reviewCounter").textContent = reviewCount;

// Footer year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Last modified date
document.querySelector("#lastModified").textContent =
    `Last Modified: ${document.lastModified}`;