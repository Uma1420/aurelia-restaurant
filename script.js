
// AURELIA RESTAURANT WEBSITE

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// 2. MENU CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const foodCards = document.querySelectorAll(".food-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        foodCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === category
            ) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


// 3. SET CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// 4. PREVENT PAST RESERVATION DATES

const dateInput = document.getElementById("guestDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;


// 5. WHATSAPP RESERVATION

const bookingForm = document.getElementById("bookingForm");

// IMPORTANT: Replace this demo number with the restaurant's
// real WhatsApp number, including country code.
const WHATSAPP_NUMBER = "91 9876543210";

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const date = document.getElementById("guestDate").value;
    const time = document.getElementById("guestTime").value;
    const guests = document.getElementById("guestCount").value;

    if (!name || !date || !time || !guests) {
        alert("Please complete all booking details.");
        return;
    }

    if (date < localToday) {
        alert("Please select a future date.");
        return;
    }

    const message = `
Hello Aurelia!

I would like to request a table reservation.

Name: ${name}
Date: ${date}
Time: ${time}
Number of Guests: ${guests}

Please confirm my reservation.

Thank you!
`;

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

});

