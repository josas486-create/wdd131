const temples = [
    {
        templeName: "Salt Lake Utah",
        location: "Salt Lake City, Utah, United States",
        dedicated: "1893, April, 6",
        area: 253015,
        imageUrl: "images/salt-lake-temple.webp"
    },

    {
        templeName: "Accra Ghana",
        location: "Accra, Ghana",
        dedicated: "2004, January, 11",
        area: 17500,
        imageUrl: "images/accra-temple.webp"
    },

    {
        templeName: "Durban South Africa",
        location: "Durban, South Africa",
        dedicated: "2020, February, 16",
        area: 19860,
        imageUrl: "images/durban-temple.webp"
    }
];

const gallery = document.querySelector("#temple-gallery");
const heading = document.querySelector("main h1");
const navLinks = document.querySelectorAll("nav a");

// Display temple cards
function displayTemples(templeList) {
    gallery.innerHTML = "";

    if (templeList.length === 0) {
        gallery.innerHTML = "<p>No temples found in this category.</p>";
        return;
    }

    templeList.forEach((temple) => {
        const figure = document.createElement("figure");

        const image = document.createElement("img");
        image.src = temple.imageUrl;
        image.alt = temple.templeName;
        image.loading = "lazy";

        // Show an error if the image cannot load
        image.onerror = function () {
            console.log("Image could not be loaded: " + temple.imageUrl);
            image.alt = "Image unavailable: " + temple.templeName;
        };

        const caption = document.createElement("figcaption");

        const name = document.createElement("h2");
        name.textContent = temple.templeName;

        const location = document.createElement("p");
        location.innerHTML = `<strong>Location:</strong> ${temple.location}`;

        const dedicated = document.createElement("p");
        dedicated.innerHTML = `<strong>Dedicated:</strong> ${temple.dedicated}`;

        const area = document.createElement("p");
        area.innerHTML = `<strong>Area:</strong> ${temple.area.toLocaleString()} sq ft`;

        caption.appendChild(name);
        caption.appendChild(location);
        caption.appendChild(dedicated);
        caption.appendChild(area);

        figure.appendChild(image);
        figure.appendChild(caption);

        gallery.appendChild(figure);
    });
}

// Filter temples
function filterTemples(filter) {
    let filteredTemples = temples;

    if (filter === "old") {
        filteredTemples = temples.filter((temple) =>
            new Date(temple.dedicated).getFullYear() < 1900
        );
        heading.textContent = "Old Temples";
    }

    else if (filter === "new") {
        filteredTemples = temples.filter((temple) =>
            new Date(temple.dedicated).getFullYear() > 2000
        );
        heading.textContent = "New Temples";
    }

    else if (filter === "large") {
        filteredTemples = temples.filter((temple) =>
            temple.area > 90000
        );
        heading.textContent = "Large Temples";
    }

    else if (filter === "small") {
        filteredTemples = temples.filter((temple) =>
            temple.area < 10000
        );
        heading.textContent = "Small Temples";
    }

    else {
        heading.textContent = "Home";
    }

    displayTemples(filteredTemples);
}

// Navigation
navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        filterTemples(link.dataset.filter);
    });
});

// Hamburger menu
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");

    menuButton.setAttribute("aria-expanded", isOpen);
});

// Footer year
document.querySelector("#currentyear").textContent =
    new Date().getFullYear();

// Last modified
document.querySelector("#lastModified").textContent =
    `Last Modified: ${document.lastModified}`;

// Display all temples
displayTemples(temples);