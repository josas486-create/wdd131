// Display Current Year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Display Last Modified Date
document.querySelector("#lastModified").textContent =
    "Last Modification: " + document.lastModified;

// Hamburger Menu
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", function () {

    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuButton.textContent = "✖";
        menuButton.setAttribute("aria-expanded", "true");
    } else {
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    }

});
