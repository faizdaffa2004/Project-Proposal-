// Sample Product Data
const products = [
    {
        id: 1,
        name: "Oversized Linen Shirt",
        category: "men",
        price: 349000,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Pleated Midi Dress",
        category: "women",
        price: 499000,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Minimalist Leather Tote",
        category: "accessories",
        price: 620000,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Tailored Chino Trousers",
        category: "men",
        price: 429000,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Structured Wool Blazer",
        category: "women",
        price: 749000,
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Classic Tortoise Sunglasses",
        category: "accessories",
        price: 250000,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80"
    }
];

let cart = [];

// Format currency to Indonesian Rupiah
function formatRupiah(amount) {
    return "Rp" + amount.toLocaleString("id-ID");
}

// Render products to the grid
function displayProducts(items) {
    const productList = document.getElementById("product-list");
    productList.innerHTML = "";

    items.forEach(product => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="product-price">${formatRupiah(product.price)}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">ADD TO CART</button>
            </div>
        `;
        productList.appendChild(card);
    });
}

// Filter products by category
function filterProducts(category, btnElement) {
    if (btnElement) {
        document.querySelectorAll(".filter-buttons button").forEach(btn => btn.classList.remove("active"));
        btnElement.classList.add("active");
    }

    if (category === "all") {
        displayProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        displayProducts(filtered);
    }
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update cart count, items list, and total
function updateCartUI() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    cartItems.innerHTML = "";
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p style='margin: 1rem 0; color: #777777;'>Your cart is empty.</p>";
    } else {
        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            const div = document.createElement("div");
            div.className = "cart-item";
            div.innerHTML = `
                <div>
                    <strong>${item.name}</strong> (x${item.quantity})<br>
                    <small>${formatRupiah(item.price * item.quantity)}</small>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            `;
            cartItems.appendChild(div);
        });
    }

    cartTotal.textContent = `Total: ${formatRupiah(totalPrice)}`;
}

// Modal controls
function showCart() {
    document.getElementById("cart-modal").style.display = "flex";
}

function closeCart() {
    document.getElementById("cart-modal").style.display = "none";
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Thank you for shopping at ATELIER! Your order has been placed.");
    cart = [];
    updateCartUI();
    closeCart();
}

// Initialize store on page load
displayProducts(products);
updateCartUI();