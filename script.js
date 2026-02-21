const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");
const locationDiv = document.getElementById("location");

/* SEARCH */
searchInput.addEventListener("keyup", () => {
    const value = searchInput.value.toLowerCase();
    cards.forEach(card => {
        const name = card.dataset.name;
        card.style.display = name.includes(value) ? "block" : "none";
    });
});

/* CARD CLICK */
cards.forEach(card => {
    card.addEventListener("click", () => {
        alert("Opening " + card.dataset.name.toUpperCase() + " 🍽️");
    });
});

/* LOCATION CHANGE */
locationDiv.addEventListener("click", () => {
    const newLoc = prompt("Enter your location");
    if (newLoc) {
        locationDiv.innerHTML = "📍 " + newLoc;
    }
});

/* FILTER BY RATING */
function filterByRating(min) {
    cards.forEach(card => {
        const rating = parseFloat(card.dataset.rating);
        card.style.display = rating >= min ? "block" : "none";
    });
}

/* SHOW ALL */
function showAll() {
    cards.forEach(card => card.style.display = "block");
}
