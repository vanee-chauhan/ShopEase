

import { products } from "./products.js";

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const cartContainer = document.getElementById("cartContainer");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const sortFilter = document.getElementById("sortFilter");
const productModal = document.getElementById("productModal");
const modalDetails = document.getElementById("modalDetails");
const closeModal = document.getElementById("closeModal");
const wishlistContainer = document.getElementById("wishlistContainer");
const wishlistCount = document.getElementById("wishlistCount");
const checkoutForm = document.getElementById("checkoutForm");
const customerName = document.getElementById("customerName");
const customerEmail = document.getElementById("customerEmail");
const customerPhone = document.getElementById("customerPhone");
const customerAddress = document.getElementById("customerAddress");
const orderSummaryItems = document.getElementById("orderSummaryItems");
const orderSummaryTotal = document.getElementById("orderSummaryTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function saveWishlist() {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

function updateWishlistCount() {
    wishlistCount.textContent = wishlist.length;
}



function updateCartCount() {

    let count = 0;

    cart.forEach(function(item) {
        count += item.quantity;
    });

    cartCount.textContent = count;
}



function displayProducts(productList) {
    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(function(product) {
        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <p>${product.description}</p>
         <button class="details-btn" data-id="${product.id}">
    View Details
</button>
<button class="wishlist-btn" data-id="${product.id}">
    ❤️ Add to Wishlist
</button>
        `;

        productContainer.appendChild(productCard);
    });
}


function displayWishlist() {

    updateWishlistCount();

    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistContainer.innerHTML = "<p>Your wishlist is empty.</p>";
        return;
    }

    wishlist.forEach(function(productId) {

        const product = products.find(function(product) {
            return product.id === productId;
        });

        if (!product) return;

        wishlistContainer.innerHTML += `
            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button class="wishlist-add-btn" data-id="${product.id}">
    Add to Cart
</button>

                <button class="remove-wishlist-btn" data-id="${product.id}">
                    Remove from Wishlist
                </button>

                

            </div>
        `;
    });
}


function viewProductDetails(productId) {

    const product = products.find(function(product) {
        return product.id === productId;
    });

    if (!product) return;

    modalDetails.innerHTML = `
        <img src="${product.image}" alt="${product.name}">

        <h2>${product.name}</h2>

        <h3>Price: ₹${product.price}</h3>

        <p>Category: ${product.category}</p>

        <p>${product.description}</p>

        <button class="modal-add-btn" data-id="${product.id}">
            Add to Cart
        </button>
    `;

    productModal.style.display = "flex";
}


function addToCart(productId) {

    const selectedProduct = products.find(function(product) {
        return product.id === productId;
    });

    const existingProduct = cart.find(function(item) {
        return item.id === productId;
    });

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: selectedProduct.id,
            quantity: 1
        });
    }
    saveCart();

    displayCart();
}

function addToWishlist(productId) {

    const existingProduct = wishlist.find(function(id) {
        return id === productId;
    });

    if (!existingProduct) {
        wishlist.push(productId);
        saveWishlist();
        displayWishlist();

        alert("Product added to Wishlist!");
    } else {
        alert("Product is already in your Wishlist!");
    }
}

function removeFromWishlist(productId) {

    wishlist = wishlist.filter(function(id) {
        return id !== productId;
    });

    saveWishlist();
    displayWishlist();
}



function removeFromCart(productId) {
    cart = cart.filter(function(item) {
        return item.id !== productId;
    });
    saveCart();
    displayCart();
}

// Increase product quantity
function increaseQuantity(productId) {

    const item = cart.find(function(item) {
        return item.id === productId;
    });

    if (item) {
        item.quantity++;
    }
    saveCart();
    displayCart();
}


// Decrease product quantity
function decreaseQuantity(productId) {

    const item = cart.find(function(item) {
        return item.id === productId;
    });

    if (item) {
        item.quantity--;

        if (item.quantity === 0) {
            removeFromCart(productId);
            return;
        }
    }
     saveCart();
    displayCart();
}

productContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("wishlist-btn")) {

    const productId = Number(event.target.dataset.id);

    addToWishlist(productId);

}

    if (event.target.classList.contains("details-btn")) {

    const productId = Number(event.target.dataset.id);

    viewProductDetails(productId);

}

    if (event.target.classList.contains("add-btn")) {

        const productId = Number(event.target.dataset.id);

        addToCart(productId);

        alert("Product added to cart!");
    }

});

closeModal.addEventListener("click", function() {
    productModal.style.display = "none";
});

productModal.addEventListener("click", function(event) {

    if (event.target === productModal) {
        productModal.style.display = "none";
    }

    if (event.target.classList.contains("modal-add-btn")) {

        const productId = Number(event.target.dataset.id);

        addToCart(productId);

        productModal.style.display = "none";
    }
});


cartContainer.addEventListener("click", function(event) {

    const productId = Number(event.target.dataset.id);

    if (event.target.classList.contains("remove-btn")) {
        removeFromCart(productId);
    }

    if (event.target.classList.contains("increase-btn")) {
        increaseQuantity(productId);
    }

    if (event.target.classList.contains("decrease-btn")) {
        decreaseQuantity(productId);
    }

});



wishlistContainer.addEventListener("click", function(event) {

    const productId = Number(event.target.dataset.id);

    // Remove product from Wishlist
    if (event.target.classList.contains("remove-wishlist-btn")) {

        removeFromWishlist(productId);

    }

    // Add product to Cart
    if (event.target.classList.contains("wishlist-add-btn")) {

        addToCart(productId);

        alert("Product added to Cart!");

    }

});



function displayCart() {
    displayOrderSummary();
    updateCartCount();

    // Clear previous cart items
    cartContainer.innerHTML = "";

    let total = 0;

    // Check whether cart is empty
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    }

    // Display each cart item
    cart.forEach(function(item) {

        const product = products.find(function(product) {
            return product.id === item.id;
        });

        if (!product) return;

        const itemTotal = product.price * item.quantity;

        total += itemTotal;

        cartContainer.innerHTML += `
            <div class="cart-item">

                <div class="cart-product-info">
                    <h3>${product.name}</h3>
                    <p>Price: ₹${product.price}</p>
                    <div class="quantity-controls">

    <button class="decrease-btn" data-id="${product.id}">
        -
    </button>

    <span>${item.quantity}</span>

    <button class="increase-btn" data-id="${product.id}">
        +
    </button>

</div>
                    <p>Subtotal: ₹${itemTotal}</p>
                </div>

                <button class="remove-btn" data-id="${product.id}">
                    Remove
                </button>

            </div>
        `;
    });

    // Update total price
    cartTotal.textContent = total;
}

     //display order summary
function displayOrderSummary() {

    orderSummaryItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {

        const product = products.find(function(p) {
            return p.id === item.id;
        });

        if (product) {

            const subtotal = product.price * item.quantity;

            total += subtotal;

            orderSummaryItems.innerHTML += `
                <div class="summary-item">
                    <p>${product.name} × ${item.quantity}</p>
                    <p>₹${subtotal}</p>
                </div>
            `;
        }

    });

    orderSummaryTotal.textContent = total;
}


// Filter products by category

function filterProducts() {

    // Get search text
    const searchText = searchInput.value.toLowerCase().trim();

    // Get selected category
    const selectedCategory = categoryFilter.value;

    // Get selected sorting option
    const selectedSort = sortFilter.value;

    // Filter products
    let filteredProducts = products.filter(function(product) {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    // Sort products
    if (selectedSort === "lowToHigh") {
        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    else if (selectedSort === "highToLow") {
        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }

    else if (selectedSort === "nameAZ") {
        filteredProducts.sort(function(a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    else if (selectedSort === "nameZA") {
        filteredProducts.sort(function(a, b) {
            return b.name.localeCompare(a.name);
        });
    }

    // Display filtered and sorted products
    displayProducts(filteredProducts);
}



// Run filter when category changes
categoryFilter.addEventListener("change", filterProducts);
searchInput.addEventListener("input", filterProducts);
sortFilter.addEventListener("change", filterProducts);


checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    // Check whether the cart is empty
    if (cart.length === 0) {
        alert("Your cart is empty! Please add products first.");
        return;
    }

    // Calculate total order amount
    let orderTotal = 0;

    cart.forEach(function(item) {

        const product = products.find(function(p) {
            return p.id === item.id;
        });

        if (product) {
            orderTotal += product.price * item.quantity;
        }

    });

    // Show order confirmation
    alert(
        "Order placed successfully!\n\n" +
        "Customer: " + customerName.value + "\n" +
        "Total Amount: ₹" + orderTotal + "\n\n" +
        "Thank you for shopping with ShopEase!"
    );

    // Clear cart after successful order
    cart = [];

    saveCart();
    displayCart();

    // Clear checkout form
    checkoutForm.reset();

});


// Display all products initially
displayProducts(products);
displayWishlist();
displayCart();
displayOrderSummary();