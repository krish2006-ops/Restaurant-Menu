
const foodItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 250,
        description: "Classic pizza with cheese and fresh basil.",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600"
    },
    {
        id: 2,
        name: "Farmhouse Pizza",
        category: "Pizza",
        price: 320,
        description: "Loaded with fresh vegetables and cheese.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
    },
    {
        id: 3,
        name: "Classic Burger",
        category: "Burgers",
        price: 150,
        description: "Juicy burger with lettuce and special sauce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 4,
        name: "Cheese Burger",
        category: "Burgers",
        price: 190,
        description: "Delicious burger topped with melted cheese.",
        image:"https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80"
    },
    {
        id: 5,
        name: "White Sauce Pasta",
        category: "Pasta",
        price: 200,
        description: "Creamy pasta with herbs and fresh vegetables.",
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600"
    },
    {
        id: 6,
        name: "Red Sauce Pasta",
        category: "Pasta",
        price: 220,
        description: "Italian pasta in rich tomato sauce.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600"
    },
    {
        id: 7,
        name: "Cold Coffee",
        category: "Drinks",
        price: 80,
        description: "Refreshing chilled coffee.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
        id: 8,
        name: "Fresh Lemonade",
        category: "Drinks",
        price: 60,
        description: "Fresh lemon drink with a refreshing taste.",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=600&q=80",
    }
];

let cart = [];
let selectedCategory = "All";

const foodGrid = document.getElementById("foodGrid");
const searchInput = document.getElementById("searchInput");
const categories = document.getElementById("categories");
const noResults = document.getElementById("noResults");

const cartPanel = document.getElementById("cartPanel");
const cartOverlay = document.getElementById("cartOverlay");
const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const emptyCart = document.getElementById("emptyCart");
const clearCart = document.getElementById("clearCart");

// Display food menu
function displayMenu() {
    const searchText = searchInput.value.toLowerCase().trim();

    const filteredItems = foodItems.filter(item => {
        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    foodGrid.innerHTML = filteredItems.map(item => `
        <article class="food-card">
            <img
                src="${item.image}"
                alt="${item.name}"
                loading="lazy"
                onerror="this.onerror=null;this.src='https://placehold.co/600x400?text=Food+Image';"
            >

            <div class="food-info">
                <span class="food-category">${item.category}</span>
                <h3>${item.name}</h3>
                <p class="food-description">${item.description}</p>

                <div class="food-bottom">
                    <span class="food-price">₹${item.price}</span>
                    <button
                        class="add-btn"
                        data-add="${item.id}"
                        type="button"
                    >
                        + Add
                    </button>
                </div>
            </div>
        </article>
    `).join("");

    noResults.style.display =
        filteredItems.length === 0 ? "block" : "none";
}

// Add food to cart
function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        const food = foodItems.find(item => item.id === id);

        if (!food) return;

        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();
}

// Update shopping cart
function updateCart() {
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price * item.quantity}</p>
                <button
                    class="remove-item"
                    data-remove="${item.id}"
                    type="button"
                >
                    Remove
                </button>
            </div>

            <div class="quantity-controls">
                <button
                    data-decrease="${item.id}"
                    type="button"
                    aria-label="Decrease quantity"
                >−</button>

                <span>${item.quantity}</span>

                <button
                    data-increase="${item.id}"
                    type="button"
                    aria-label="Increase quantity"
                >+</button>
            </div>
        </div>
    `).join("");

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const totalAmount = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = `₹${totalAmount}`;

    emptyCart.style.display =
        cart.length === 0 ? "block" : "none";
}

// Change quantity
function changeQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== id);
    }

    updateCart();
}

// Remove item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Open cart
function openCart() {
    cartPanel.classList.add("open");
    cartOverlay.classList.add("show");
}

// Close cart
function hideCart() {
    cartPanel.classList.remove("open");
    cartOverlay.classList.remove("show");
}

// Food category filters
categories.addEventListener("click", function(event) {
    const button = event.target.closest(".category-btn");

    if (!button) return;

    selectedCategory = button.dataset.category;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
    displayMenu();
});

// Search food
searchInput.addEventListener("input", displayMenu);

// Handle food menu buttons
foodGrid.addEventListener("click", function(event) {
    const button = event.target.closest("[data-add]");

    if (!button) return;

    addToCart(Number(button.dataset.add));
});

// Handle cart buttons
cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(
        button.dataset.increase ||
        button.dataset.decrease ||
        button.dataset.remove
    );

    if (button.dataset.increase) {
        changeQuantity(id, 1);
    } else if (button.dataset.decrease) {
        changeQuantity(id, -1);
    } else if (button.dataset.remove) {
        removeItem(id);
    }
});

// Open and close cart
cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", hideCart);
cartOverlay.addEventListener("click", hideCart);

// Clear complete cart
clearCart.addEventListener("click", function() {
    cart = [];
    updateCart();
});

// Initial display
displayMenu();
updateCart();
