// Sample Products Data
const products = [
    {
        id: 1,
        name: 'Apple iPhone 15 Pro',
        category: 'electronics',
        price: 119999,
        originalPrice: 129999,
        rating: 4.5,
        reviews: 1250,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMVljaHR_97aIMJexZNx2mVlhmIOww7tZKug&s/200x300/333333/ffffff?text=iPhone+15+Pro',
        badge: 'Best Deal'
    },
    {
        id: 2,
        name: 'Samsung Galaxy A14',
        category: 'electronics',
        price: 12999,
        originalPrice: 16999,
        rating: 4.2,
        reviews: 890,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROgWbK4TncJ2_8a6Z6BOvWEj4A0bGiMJ2mQQ&s/200x300/000000/ffffff?text=Galaxy+A14',
        badge: 'Save 24%'
    },
    {
        id: 3,
        name: 'Blue Nike Running Shoes',
        category: 'fashion',
        price: 4999,
        originalPrice: 7999,
        rating: 4.3,
        reviews: 420,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsPN_6B0tW5cXjvs8TIfVd3q4hlQesNQiAxg&s/200x300/1e90ff/ffffff?text=Nike+Shoes',
        badge: 'Sale'
    },
    {
        id: 4,
        name: 'Sony Wireless Headphones',
        category: 'electronics',
        price: 8999,
        originalPrice: 14999,
        rating: 4.6,
        reviews: 670,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQlZNL7c_HwK1QAEDLf1bIVN-IipMp56gXpA&s/200x300/000000/ffffff?text=Sony+Headphones',
        badge: 'Hot Deal'
    },
    {
        id: 5,
        name: 'Wooden Coffee Table',
        category: 'home',
        price: 12999,
        originalPrice: 18999,
        rating: 4.4,
        reviews: 310,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxBqP-hiTuqCWLCIspwD-ll74D1KX-By82Cg&s/200x300/8b4513/ffffff?text=Coffee+Table',
        badge: 'Popular'
    },
    {
        id: 6,
        name: 'Maybelline Foundation',
        category: 'beauty',
        price: 399,
        originalPrice: 599,
        rating: 4.1,
        reviews: 1100,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUa67hHpsgPojsIwOW1uM9SWB7GaHnnLP8vQ&s/200x300/fdbcb4/ffffff?text=Foundation',
        badge: 'Trending'
    },
    {
        id: 7,
        name: 'The Midnight Library',
        category: 'books',
        price: 299,
        originalPrice: 499,
        rating: 4.7,
        reviews: 2340,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCWQ4w60bG_S5_deHV-qhT33g-ZNWILNQCvA&s/200x300/2c3e50/ffffff?text=Midnight+Library',
        badge: 'Best Seller'
    },
    {
        id: 8,
        name: 'Cricket Bat Combo',
        category: 'sports',
        price: 1999,
        originalPrice: 2999,
        rating: 4.2,
        reviews: 450,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPXs9IthkIjr0QrVOUCFd-XMB64JInzL1QWA&s/200x300/8b4513/ffffff?text=Cricket+Bat',
        badge: 'Sale'
    },
    {
        id: 9,
        name: 'LEGO City Set',
        category: 'toys',
        price: 3499,
        originalPrice: 4999,
        rating: 4.4,
        reviews: 780,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTncxjj3H6WjstkQg5iYZywvkGwK1-5HLSsDQ&s/200x300/ffcc00/000000?text=LEGO+City',
        badge: 'Save 30%'
    },
    {
        id: 10,
        name: 'Google Pixel 8',
        category: 'electronics',
        price: 79999,
        originalPrice: 89999,
        rating: 4.5,
        reviews: 1560,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsTLcH9EqpPoYz_2xZSCAwusNnCGipUEiDkw&s/200x300/000000/4285f4?text=Pixel+8',
        badge: 'Hot Deal'
    },
    {
        id: 11,
        name: 'Adidas Sports T-Shirt',
        category: 'fashion',
        price: 999,
        originalPrice: 1999,
        rating: 4.3,
        reviews: 540,
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg8U7n3EehGShd0oKHfLRb4JqqnoUj86BL0Q&s/200x300/000000/ffffff?text=Adidas+T-Shirt',
        badge: 'Save 50%'
    },
    {
        id: 12,
        name: 'Stainless Steel Water Bottle',
        category: 'home',
        price: 699,
        originalPrice: 999,
        rating: 4.6,
        reviews: 890,
        image: 'https://www.thinkitchen.in/cdn/shop/files/ZK141-304.jpg?v=1689160458/200x300/c0c0c0/888888?text=Water+Bottle',
        badge: 'Popular'
    }
];

let cart = [];
let currentFilter = 'all';

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    displayProducts(products);
    loadCartFromStorage();
});

function displayProducts(productsToDisplay) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    productsToDisplay.forEach(product => {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            ${product.badge ? `<div class="badge">${product.badge}</div>` : ''}
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="rating">
                    <span class="stars">⭐ ${product.rating}</span>
                    <span>(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">₹${product.price.toLocaleString()}</span>
                    <span class="original-price">₹${product.originalPrice.toLocaleString()}</span>
                    <span class="discount">${discount}% off</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        grid.appendChild(productCard);
    });
}

function filterByCategory(category) {
    currentFilter = category;
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    displayProducts(filtered);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCartToStorage();
    updateCartCount();
    showNotification(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartCount();
    displayCart();
}

function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div style="font-size: 12px; color: #666;">Qty: ${item.quantity}</div>
                <div class="cart-item-price">₹${(item.price * item.quantity).toLocaleString()}</div>
            </div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    cartSummary.style.display = 'block';
    updateCartTotal();
}

function updateCartTotal() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal;

    document.getElementById('subtotal').textContent = `₹${subtotal.toLocaleString()}`;
    document.getElementById('total').textContent = `₹${total.toLocaleString()}`;
}

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function searchProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm)
    );
    displayProducts(filtered);
}

function openCart() {
    displayCart();
    document.getElementById('cartModal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function openLoginModal() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLoginModal() {
    document.getElementById('loginModal').style.display = 'none';
}

function openSignupModal() {
    document.getElementById('signupModal').style.display = 'block';
}

function closeSignupModal() {
    document.getElementById('signupModal').style.display = 'none';
}

function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

function handleLogin(e) {
    e.preventDefault();
    showNotification('Login successful!');
    closeLoginModal();
}

function handleSignup(e) {
    e.preventDefault();
    showNotification('Account created successfully!');
    closeSignupModal();
}

function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    showNotification('Order placed successfully! Thank you for shopping.');
    cart = [];
    saveCartToStorage();
    updateCartCount();
    closeCart();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 300;
        animation: slideInRight 0.3s;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function saveCartToStorage() {
    localStorage.setItem('flipkartCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const saved = localStorage.getItem('flipkartCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCartCount();
    }
}

// Close modals on outside click
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    const cartModal = document.getElementById('cartModal');

    if (event.target === loginModal) loginModal.style.display = 'none';
    if (event.target === signupModal) signupModal.style.display = 'none';
    if (event.target === cartModal) cartModal.style.display = 'none';
}

// Allow Enter key in search
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') searchProducts();
    });
});