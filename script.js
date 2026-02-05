// ===== SEARCH FUNCTIONALITY (REAL AMAZON LINK) =====
const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

searchIcon.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query === "") {
        alert("Please enter something to search");
    } else {
        const amazonURL = `https://www.amazon.in/s?k=${encodeURIComponent(query)}`;
        window.open(amazonURL, "_blank");
    }
});

// Enter key support
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchIcon.click();
    }
});


// ===== BACK TO TOP =====
document.querySelector(".foot-panel1").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// ===== SEE MORE → AMAZON CATEGORY SEARCH =====
const seeMoreLinks = document.querySelectorAll(".box-content p");

seeMoreLinks.forEach((link) => {
    link.addEventListener("click", () => {
        const category = link.parentElement.querySelector("h2").innerText;
        const amazonURL = `https://www.amazon.in/s?k=${encodeURIComponent(category)}`;
        window.open(amazonURL, "_blank");
    });
});


// ===== CLICK ENTIRE CATEGORY BOX =====
const boxes = document.querySelectorAll(".box");

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        const category = box.querySelector("h2").innerText;
        const amazonURL = `https://www.amazon.in/s?k=${encodeURIComponent(category)}`;
        window.open(amazonURL, "_blank");
    });
});


// ===== CART =====
document.querySelector(".nav-cart").addEventListener("click", () => {
    window.open("https://www.amazon.in/gp/cart/view.html", "_blank");
});


// ===== SIGN IN =====
document.querySelector(".nav-signin").addEventListener("click", () => {
    window.open("https://www.amazon.in/ap/signin", "_blank");
});


// ===== RETURNS & ORDERS =====
document.querySelector(".nav-Return").addEventListener("click", () => {
    window.open("https://www.amazon.in/gp/css/order-history", "_blank");
});


// ===== NAVBAR LOGO → AMAZON HOME =====
document.querySelector(".nav-logo").addEventListener("click", () => {
    window.open("https://www.amazon.in", "_blank");
});


// ===== PANEL MENU ITEMS =====
document.querySelectorAll(".panel-option p").forEach((item) => {
    item.addEventListener("click", () => {
        const amazonURL = `https://www.amazon.in/s?k=${encodeURIComponent(item.innerText)}`;
        window.open(amazonURL, "_blank");
    });
});
