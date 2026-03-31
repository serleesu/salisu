// Product Database
const farmProducts = [
    { id: 1, name: "Fresh Free-Range Eggs (Tray)", price: 4.99, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=200&fit=crop", description: "30 fresh eggs from free-range hens" },
    { id: 2, name: "Whole Organic Chicken", price: 12.99, image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?w=300&h=200&fit=crop", description: "2-3 kg, hormone-free, ready to cook" },
    { id: 3, name: "Chicken Breast (500g)", price: 6.99, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=200&fit=crop", description: "Boneless, skinless chicken breast" },
    { id: 4, name: "Farm Fresh Eggs (Dozen)", price: 3.49, image: "https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?w=300&h=200&fit=crop", description: "12 large organic eggs" },
    { id: 5, name: "Chicken Thighs (4 pcs)", price: 7.99, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300&h=200&fit=crop", description: "Juicy chicken thighs, skin-on" },
    { id: 6, name: "Poultry Feed (25kg)", price: 24.99, image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300&h=200&fit=crop", description: "Premium organic poultry feed" }
];

// Store products in localStorage for cart page to access
if (!localStorage.getItem('salisuProducts')) {
    localStorage.setItem('salisuProducts', JSON.stringify(farmProducts));
}

// Add to Cart Function
window.addToCart = function(productId) {
    let cart = JSON.parse(localStorage.getItem('salisuCart') || '[]');
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    
    localStorage.setItem('salisuCart', JSON.stringify(cart));
    
    // Show notification
    const product = farmProducts.find(p => p.id === productId);
    alert(`✅ ${product.name} added to cart!`);
    
    // Update cart count in navigation
    updateAllCartCounts();
    
    // Trigger storage event for other tabs
    window.dispatchEvent(new Event('storage'));
};

// Update cart count across all pages
function updateAllCartCounts() {
    const cart = JSON.parse(localStorage.getItem('salisuCart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartSpans = document.querySelectorAll('#cartCountNav');
    cartSpans.forEach(span => {
        if (span) span.innerText = totalItems;
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    updateAllCartCounts();
});

// Listen for cart updates from other tabs
window.addEventListener('storage', () => {
    updateAllCartCounts();
});

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { farmProducts, addToCart: window.addToCart };
}