
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Close menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.textContent = "☰";

    });

});

// FOOD ORDERING SYSTEM

const orderForm = document.getElementById("orderForm");
const foodItem = document.getElementById("foodItem");
const foodQuantity = document.getElementById("foodQuantity");
const orderTotal = document.getElementById("orderTotal");

function calculateOrderTotal() {
    const selectedOption = foodItem.options[foodItem.selectedIndex];

    const price = Number(selectedOption.dataset.price || 0);
    const quantity = Number(foodQuantity.value) || 0;

    const total = price * quantity;

    orderTotal.textContent =
        "Total: TSh " + total.toLocaleString("en-US");
}

// Update total whenever the meal or quantity changes
foodItem.addEventListener("change", calculateOrderTotal);
foodQuantity.addEventListener("input", calculateOrderTotal);

// Prepare WhatsApp order enquiry
orderForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const customerName =
        document.getElementById("customerName").value.trim();

    const selectedOption = foodItem.options[foodItem.selectedIndex];

    const meal = selectedOption.value;
    const price = Number(selectedOption.dataset.price);
    const quantity = Number(foodQuantity.value);

    if (!customerName || !meal || quantity < 1 || !Number.isInteger(quantity)) {
        alert("Please enter your name and select a valid meal quantity.");
        return;
    }

    const total = price * quantity;

    const message =
        "Hello Mwangaza Restaurant!\n\n" +
        "I would like to make an order enquiry.\n\n" +
        "Name: " + customerName + "\n" +
        "Meal: " + meal + "\n" +
        "Quantity: " + quantity + "\n" +
        "Total: TSh " + total.toLocaleString("en-US") + "\n\n" +
        "Please confirm availability. Thank you!";

    // Demo contact: Evolve Digital Studio's WhatsApp number.
    // Replace with the restaurant owner's number for a real client.
    const phoneNumber = "255753510981";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});
