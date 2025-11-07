// Philippine Motorcycle Data
const motorcycles = [
    {
        id: 1,
        name: "Honda Click 160",
        brand: "Honda",
        price: 115000,
        image: "images/click 160.jpg",
        engine: "160cc",
        type: "Scooter",
        fuel: "Gasoline",
        transmission: "Automatic",
        description: "Perfect urban commuter with excellent fuel efficiency",
        badge: "popular"
    },
    {
        id: 2,
        name: "Yamaha Mio i 125",
        brand: "Yamaha",
        price: 89000,
        image: "images/mio.jpg",
        engine: "125cc",
        type: "Scooter",
        fuel: "Gasoline",
        transmission: "Automatic",
        description: "Stylish and economical scooter for daily rides",
        badge: "new"
    },
    {
        id: 3,
        name: "Honda TMX 155",
        brand: "Honda",
        price: 98000,
        image: "images/tmx.jpg",
        engine: "155cc",
        type: "Underbone",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Reliable underbone motorcycle for all terrains",
        badge: ""
    },
    {
        id: 4,
        name: "Suzuki Raider R150",
        brand: "Suzuki",
        price: 105000,
        image: "images/rfi.jpg",
        engine: "150cc",
        type: "Underbone",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Sporty underbone with powerful performance",
        badge: "sale"
    },
    {
        id: 5,
        name: "Kawasaki Rouser 200NS",
        brand: "Kawasaki",
        price: 135000,
        image: "images/Kawasaki Rouser 200NS.jpg",
        engine: "200cc",
        type: "Naked Sport",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Aggressive naked sport bike for enthusiasts",
        badge: "popular"
    },
    {
        id: 6,
        name: "TVS Apache RTR 160",
        brand: "TVS",
        price: 125000,
        image: "images/TVS Apache RTR 160.jpg",
        engine: "160cc",
        type: "Sport",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Racing-inspired motorcycle with advanced features",
        badge: "new"
    },
    {
        id: 7,
        name: "Honda Beat 110",
        brand: "Honda",
        price: 75000,
        image: "images/Honda Beat 110.jpg",
        engine: "110cc",
        type: "Scooter",
        fuel: "Gasoline",
        transmission: "Automatic",
        description: "Affordable and fuel-efficient city scooter",
        badge: ""
    },
    {
        id: 8,
        name: "Yamaha Sniper 155",
        brand: "Yamaha",
        price: 110000,
        image: "images/Yamaha Sniper 155.jpg",
        engine: "155cc",
        type: "Underbone",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Versatile underbone for work and leisure",
        badge: "popular"
    },
    {
        id: 9,
        name: "Suzuki Smash 115",
        brand: "Suzuki",
        price: 82000,
        image: "images/Suzuki Smash.jpg",
        engine: "115cc",
        type: "Underbone",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Compact and efficient underbone motorcycle",
        badge: ""
    },
    {
        id: 10,
        name: "Honda CB150R",
        brand: "Honda",
        price: 165000,
        image: "images/Honda CB150R.jpg",
        engine: "150cc",
        type: "Naked Sport",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Premium naked sport bike with modern styling",
        badge: "new"
    },
    {
        id: 11,
        name: "Yamaha Aerox 155",
        brand: "Yamaha",
        price: 145000,
        image: "images/Yamaha Aerox 155.jpg",
        engine: "155cc",
        type: "Scooter",
        fuel: "Gasoline",
        transmission: "Automatic",
        description: "High-performance scooter with sporty design",
        badge: "popular"
    },
    {
        id: 12,
        name: "TVS Dazz 110",
        brand: "TVS",
        price: 68000,
        image: "images/TVS Dazz 110.jpg",
        engine: "110cc",
        type: "Underbone",
        fuel: "Gasoline",
        transmission: "Manual",
        description: "Budget-friendly underbone for everyday use",
        badge: "sale"
    }
];

// Global variables
let filteredMotorcycles = [...motorcycles];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    updateCartCount();
    
    // Add event listeners
    const sortSelect = document.getElementById('sortSelect');
    const brandFilter = document.getElementById('brandFilter');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', handleSort);
    }
    
    if (brandFilter) {
        brandFilter.addEventListener('change', handleFilter);
    }
    
    // Add navigation loading effects
    addNavigationEffects();
    
    // Initialize checkout page if we're on it
    if (window.location.pathname.includes('checkout.html')) {
        initializeCheckout();
    }
});

// Initialize page based on current location
function initializePage() {
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        displayProducts(motorcycles);
        updateProductCount(motorcycles.length);
    }
}

// Display products
function displayProducts(products) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    productGrid.innerHTML = '';
    
    products.forEach((motorcycle, index) => {
        const productCard = createProductCard(motorcycle, index);
        productGrid.appendChild(productCard);
    });
}

// Create product card
function createProductCard(motorcycle, index) {
    const card = document.createElement('div');
    card.className = 'product-card bg-white rounded-lg shadow-lg overflow-hidden fade-in card-hover';
    card.style.animationDelay = `${index * 0.1}s`;
    
    const badgeHtml = motorcycle.badge ? 
        `<span class="badge badge-${motorcycle.badge} absolute top-4 left-4 z-10">${motorcycle.badge.toUpperCase()}</span>` : '';
    
    card.innerHTML = `
        ${badgeHtml}
        <div class="relative overflow-hidden">
            <img src="${motorcycle.image}" alt="${motorcycle.name}" 
                 class="product-image w-full h-48 object-cover">
        </div>
        <div class="p-6">
            <div class="flex justify-between items-start mb-2">
                <h3 class="text-xl font-bold text-gray-900">${motorcycle.name}</h3>
                <span class="text-sm text-gray-500">${motorcycle.brand}</span>
            </div>
            <p class="text-gray-600 text-sm mb-4">${motorcycle.description}</p>
            
            <div class="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                <div><strong>Engine:</strong> ${motorcycle.engine}</div>
                <div><strong>Type:</strong> ${motorcycle.type}</div>
                <div><strong>Fuel:</strong> ${motorcycle.fuel}</div>
                <div><strong>Trans:</strong> ${motorcycle.transmission}</div>
            </div>
            
            <div class="flex justify-between items-center">
                <div class="price-highlight text-lg font-bold">
                    ₱${motorcycle.price.toLocaleString()}
                </div>
                <button onclick="addToCart(${motorcycle.id})" 
                        class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors btn-primary">
                    Add to Cart
                </button>
            </div>
        </div>
    `;
    
    return card;
}

// Add to cart function
function addToCart(motorcycleId) {
    const motorcycle = motorcycles.find(m => m.id === motorcycleId);
    if (!motorcycle) return;
    
    const existingItem = cart.find(item => item.id === motorcycleId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...motorcycle,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${motorcycle.name} added to cart!`);
    
    // Add bounce animation to cart icon
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.parentElement.classList.add('cart-bounce');
        setTimeout(() => {
            cartCount.parentElement.classList.remove('cart-bounce');
        }, 600);
    }
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Handle sorting
function handleSort() {
    const sortSelect = document.getElementById('sortSelect');
    const sortValue = sortSelect.value;
    
    let sortedProducts = [...filteredMotorcycles];
    
    switch (sortValue) {
        case 'name':
            sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'engine':
            sortedProducts.sort((a, b) => parseInt(a.engine) - parseInt(b.engine));
            break;
    }
    
    displayProducts(sortedProducts);
}

// Handle filtering
function handleFilter() {
    const brandFilter = document.getElementById('brandFilter');
    const brandValue = brandFilter.value;
    
    if (brandValue === 'all') {
        filteredMotorcycles = [...motorcycles];
    } else {
        filteredMotorcycles = motorcycles.filter(m => m.brand === brandValue);
    }
    
    displayProducts(filteredMotorcycles);
    updateProductCount(filteredMotorcycles.length);
    
    // Reset and apply current sort
    handleSort();
}

// Update product count
function updateProductCount(count) {
    const productCount = document.getElementById('productCount');
    if (productCount) {
        productCount.textContent = count;
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Scroll to products section
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add navigation loading effects
function addNavigationEffects() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Don't prevent default for same-page links
            if (this.getAttribute('href').startsWith('#')) return;
            
            e.preventDefault();
            showLoadingOverlay();
            
            setTimeout(() => {
                window.location.href = this.getAttribute('href');
            }, 500);
        });
    });
}

// Show loading overlay
function showLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.remove('hidden');
    }
}

// Hide loading overlay
function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.classList.add('hidden');
    }
}

// Initialize checkout page
function initializeCheckout() {
    displayCartItems();
    updateOrderSummary();
    
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckout);
    }
}

// Display cart items
function displayCartItems() {
    const cartItems = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');
    
    if (cart.length === 0) {
        if (emptyCart) emptyCart.classList.remove('hidden');
        if (cartContent) cartContent.classList.add('hidden');
        return;
    }
    
    if (emptyCart) emptyCart.classList.add('hidden');
    if (cartContent) cartContent.classList.remove('hidden');
    
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.className = 'flex items-center space-x-4 p-4 border-b';
        
        cartItem.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
            <div class="flex-1">
                <h4 class="font-semibold">${item.name}</h4>
                <p class="text-gray-600 text-sm">${item.engine} • ${item.type}</p>
                <p class="text-blue-600 font-bold">₱${item.price.toLocaleString()}</p>
            </div>
            <div class="quantity-controls">
                <button type="button" class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <input type="number" value="${item.quantity}" class="quantity-input" readonly>
                <button type="button" class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <button onclick="removeFromCart(${item.id})" class="text-red-500 hover:text-red-700">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                </svg>
            </button>
        `;
        
        cartItems.appendChild(cartItem);
    });
}

// Update quantity
function updateQuantity(itemId, change) {
    const item = cart.find(item => item.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(itemId);
        return;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateOrderSummary();
    updateCartCount();
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCartItems();
    updateOrderSummary();
    updateCartCount();
    
    const motorcycle = motorcycles.find(m => m.id === itemId);
    if (motorcycle) {
        showNotification(`${motorcycle.name} removed from cart`);
    }
}

// Update order summary
function updateOrderSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cart.length > 0 ? 2500 : 0;
    const tax = subtotal * 0.12;
    const total = subtotal + shipping + tax;
    
    const subtotalEl = document.getElementById('subtotal');
    const shippingEl = document.getElementById('shipping');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = `₱${subtotal.toLocaleString()}`;
    if (shippingEl) shippingEl.textContent = `₱${shipping.toLocaleString()}`;
    if (taxEl) taxEl.textContent = `₱${tax.toLocaleString()}`;
    if (totalEl) totalEl.textContent = `₱${total.toLocaleString()}`;
}

// Handle checkout
function handleCheckout(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    showLoadingOverlay();
    
    // Simulate order processing
    setTimeout(() => {
        const orderId = 'PM' + Date.now().toString().slice(-8);
        
        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        
        hideLoadingOverlay();
        showOrderModal(orderId);
    }, 2000);
}

// Show order modal
function showOrderModal(orderId) {
    const modal = document.getElementById('orderModal');
    const orderIdEl = document.getElementById('orderId');
    
    if (orderIdEl) orderIdEl.textContent = orderId;
    if (modal) {
        modal.classList.remove('hidden');
        modal.querySelector('.bg-white').classList.add('modal-enter');
    }
}

// Close order modal
function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.classList.add('hidden');
    }
    
    // Redirect to home page
    showLoadingOverlay();
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

// Hide loading overlay on page load
window.addEventListener('load', function() {
    hideLoadingOverlay();
});
