// ===== SALISU FARM - COMPLETE CART FUNCTIONALITY (NAIRA VERSION) =====

// Product Database - Prices in Naira (₦)
const farmProducts = [
    { id: 1, name: "Fresh Free-Range Eggs (Tray)", price: 7500, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=200&fit=crop", description: "30 fresh eggs from free-range hens" },
    { id: 2, name: "Whole Organic Chicken", price: 18500, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&h=200&fit=crop", description: "2-3 kg, hormone-free, ready to cook" },
    { id: 3, name: "Chicken Breast (500g)", price: 9500, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=200&fit=crop", description: "Boneless, skinless chicken breast" },
    { id: 4, name: "Farm Fresh Eggs (Dozen)", price: 4500, image: "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?w=300&h=200&fit=crop", description: "12 large organic eggs" },
    { id: 5, name: "Chicken Thighs (4 pcs)", price: 8500, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=200&fit=crop", description: "Juicy chicken thighs, skin-on" },
    { id: 6, name: "Poultry Feed (25kg)", price: 32500, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300&h=200&fit=crop", description: "Premium organic poultry feed" }
];

// Store products in localStorage
localStorage.setItem('salisuProducts', JSON.stringify(farmProducts));

// Initialize cart if not exists
if (!localStorage.getItem('salisuCart')) {
    localStorage.setItem('salisuCart', JSON.stringify([]));
}

// Format price in Naira
function formatNaira(amount) {
    return '₦' + amount.toLocaleString('en-NG');
}

// Add to Cart Function
window.addToCart = function(productId) {
    console.log("Adding product:", productId);
    let cart = JSON.parse(localStorage.getItem('salisuCart'));
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    
    localStorage.setItem('salisuCart', JSON.stringify(cart));
    
    // Find product name
    const product = farmProducts.find(p => p.id === productId);
    console.log("Added to cart:", product?.name);
    
    // Show notification with Naira
    alert(`✅ ${product.name} added to cart!\n\nPrice: ${formatNaira(product.price)}\n\nView your cart to complete the order.`);
    
    // Update cart count display
    updateCartCount();
    
    // Refresh cart page if open
    if (window.location.pathname.includes('cart.html')) {
        displayCartItems();
    }
};

// Update cart count in navigation
window.updateCartCount = function() {
    const cart = JSON.parse(localStorage.getItem('salisuCart'));
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    // Update all cart count spans
    document.querySelectorAll('#cartCountNav, .cart-count').forEach(span => {
        if (span) span.innerText = totalItems;
    });
    
    return totalItems;
};

// Display cart items on cart page
window.displayCartItems = function() {
    const container = document.getElementById('cartContainer');
    if (!container) return;
    
    const cart = JSON.parse(localStorage.getItem('salisuCart'));
    const products = JSON.parse(localStorage.getItem('salisuProducts'));
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart" style="text-align: center; padding: 3rem;">
                <h3>🛒 Your cart is empty</h3>
                <p>Looks like you haven't added any items yet.</p>
                <a href="shop.html" class="btn btn-primary" style="margin-top: 1rem; display: inline-block;">Browse Products</a>
            </div>
        `;
        return;
    }
    
    let cartHTML = `
        <div class="cart-container">
            <div class="cart-header" style="display: grid; grid-template-columns: 2fr 1fr 1fr 0.5fr; gap: 1rem; padding: 1rem; background: #f5f5f5; font-weight: bold; border-radius: 8px; margin-bottom: 1rem;">
                <span>Product</span>
                <span>Price (₦)</span>
                <span>Quantity</span>
                <span>Action</span>
            </div>
    `;
    
    let total = 0;
    
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            const itemTotal = product.price * item.quantity;
            total += itemTotal;
            
            cartHTML += `
                <div class="cart-item" style="display: grid; grid-template-columns: 2fr 1fr 1fr 0.5fr; gap: 1rem; padding: 1rem; border-bottom: 1px solid #ddd; align-items: center;">
                    <div>
                        <strong>${product.name}</strong>
                        <small style="display: block; color: #666;">${product.description}</small>
                    </div>
                    <div>${formatNaira(product.price)}</div>
                    <div style="display: flex; gap: 8px; align-items: center;">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})" style="width: 30px; height: 30px; border: 1px solid #ddd; background: white; border-radius: 50%; cursor: pointer;">-</button>
                        <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})" style="width: 30px; height: 30px; border: 1px solid #ddd; background: white; border-radius: 50%; cursor: pointer;">+</button>
                    </div>
                    <div>
                        <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: #ff6b6b; font-size: 1.2rem; cursor: pointer;">🗑️ Remove</button>
                    </div>
                </div>
            `;
        }
    });
    
    cartHTML += `
            <div class="cart-summary" style="margin-top: 2rem; text-align: right; padding: 1rem; background: #f9f9f9; border-radius: 8px;">
                <h3 style="margin-bottom: 1rem;">Order Summary</h3>
                <p style="font-size: 1.2rem;"><strong>Total: ${formatNaira(total)}</strong></p>
                <button class="btn btn-primary" onclick="checkout()" style="margin-top: 1rem; padding: 12px 30px;">Proceed to Checkout</button>
                <button class="btn btn-outline" onclick="clearCart()" style="margin-top: 1rem; margin-left: 1rem;">Clear Cart</button>
            </div>
        </div>
    `;
    
    container.innerHTML = cartHTML;
};

// Update quantity
window.updateQuantity = function(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    
    let cart = JSON.parse(localStorage.getItem('salisuCart'));
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        cart[itemIndex].quantity = newQuantity;
        localStorage.setItem('salisuCart', JSON.stringify(cart));
        updateCartCount();
        displayCartItems();
    }
};

// Remove from cart
window.removeFromCart = function(productId) {
    let cart = JSON.parse(localStorage.getItem('salisuCart'));
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('salisuCart', JSON.stringify(cart));
    updateCartCount();
    displayCartItems();
};

// Clear entire cart
window.clearCart = function() {
    if (confirm('Are you sure you want to clear your entire cart?')) {
        localStorage.setItem('salisuCart', JSON.stringify([]));
        updateCartCount();
        displayCartItems();
        alert('Cart cleared successfully!');
    }
};

// Checkout
window.checkout = function() {
    const cart = JSON.parse(localStorage.getItem('salisuCart'));
    if (cart.length === 0) {
        alert('Your cart is empty! Add some products first.');
        return;
    }
    
    const total = cart.reduce((sum, item) => {
        const products = JSON.parse(localStorage.getItem('salisuProducts'));
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    
    const totalItems = cart.reduce((s, i) => s + i.quantity, 0);
    
    if (confirm(`Order Summary:\n\nTotal Items: ${totalItems}\nTotal Amount: ${formatNaira(total)}\n\nProceed to checkout?`)) {
        alert(`Thank you for your order! 🎉\n\nOrder Reference: SALISU-${Date.now()}\nTotal: ${formatNaira(total)}\n\nOur team will contact you within 24 hours for delivery details and payment confirmation.\n\nWe accept: Bank Transfer, Cash on Delivery, Card Payment`);
        localStorage.setItem('salisuCart', JSON.stringify([]));
        updateCartCount();
        
        // Redirect to home or stay on cart
        if (window.location.pathname.includes('cart.html')) {
            displayCartItems();
        } else {
            window.location.href = 'cart.html';
        }
    }
};

// Debug function to check cart contents
window.checkCart = function() {
    const cart = JSON.parse(localStorage.getItem('salisuCart'));
    console.log('Current Cart:', cart);
    const products = JSON.parse(localStorage.getItem('salisuProducts'));
    let total = 0;
    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (product) {
            total += product.price * item.quantity;
        }
    });
    alert(`Cart has ${cart.length} items\nTotal quantity: ${cart.reduce((s, i) => s + i.quantity, 0)}\nTotal amount: ${formatNaira(total)}`);
    return cart;
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    displayCartItems();
});

// Listen for storage changes (when cart updates in another tab)
window.addEventListener('storage', (e) => {
    if (e.key === 'salisuCart') {
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            displayCartItems();
        }
    }
});

// Make functions available globally
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.clearCart = clearCart;
window.checkout = checkout;
window.updateCartCount = updateCartCount;
window.displayCartItems = displayCartItems;
window.checkCart = checkCart;
window.formatNaira = formatNaira;