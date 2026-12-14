// =============================
// MOBILE NAVIGATION MENU
// =============================

// Select navigation menu
const navbar = document.querySelector(".nav-links");

// Create menu button
const menuButton = document.createElement("button");

menuButton.innerHTML = "☰";
menuButton.classList.add("menu-button");

document.querySelector(".navbar").appendChild(menuButton);

// Open and close menu
menuButton.addEventListener("click", function () {

    navbar.classList.toggle("active");

});


// Close menu when a link is clicked
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

    });

});


// =============================
// AUTOMATIC COPYRIGHT YEAR
// =============================

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()} Hanzala. All Rights Reserved.</p>
`;


// =============================
// CONTACT BUTTON
// =============================

const contactButton = document.querySelector(".btn");

contactButton.addEventListener("click", function () {

    console.log("Contact section opened");

});
