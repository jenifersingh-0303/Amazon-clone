// Mock Product Data representing modern products
const products = [
    {
        id: "p1",
        title: "SonicPro Wireless Noise Cancelling Headphones",
        category: "electronics",
        priceWhole: "149",
        priceFraction: "99",
        originalPrice: "199.99",
        rating: 4.8,
        reviews: "2,492",
        badge: "Best Seller",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: "p2",
        title: "AeroGlow Mechanical Gaming Keyboard (Brown Switches)",
        category: "electronics",
        priceWhole: "89",
        priceFraction: "49",
        originalPrice: "119.99",
        rating: 4.6,
        reviews: "1,180",
        badge: "Limited Deal",
        image: "https://images.unsplash.com/photo-1618384887929-16ec33faf9c1?w=400"
    },
    {
        id: "p3",
        title: "Velocity-X Cushioned Men's Running Sneakers",
        category: "fashion",
        priceWhole: "65",
        priceFraction: "00",
        originalPrice: "85.00",
        rating: 4.4,
        reviews: "958",
        badge: "",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: "p4",
        title: "SmartFit Sport Activity Tracker & Watch Series 6",
        category: "electronics",
        priceWhole: "199",
        priceFraction: "95",
        originalPrice: "249.99",
        rating: 4.7,
        reviews: "3,812",
        badge: "Popular",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: "p5",
        title: "Aura ambient LED Color-Changing Smart Lamp",
        category: "home",
        priceWhole: "39",
        priceFraction: "99",
        originalPrice: "49.99",
        rating: 4.5,
        reviews: "542",
        badge: "",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"
    },
    {
        id: "p6",
        title: "Double-Walled Insulated French Press Coffee Maker",
        category: "home",
        priceWhole: "27",
        priceFraction: "50",
        originalPrice: "35.99",
        rating: 4.9,
        reviews: "1,675",
        badge: "Top Rated",
        image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400"
    }
];

let cartItemCount = 0;
const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const cartCountBadge = document.getElementById('cartCount');
const backToTopBtn = document.getElementById('backToTop');

// Render products dynamically
function renderProducts(filteredList) {
    productGrid.innerHTML = '';
    if (filteredList.length === 0) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); font-size: 18px; padding: 40px 0;">No products match your search query.</p>`;
        return;
    }

    filteredList.forEach(p => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.id = `card-${p.id}`;

        // Construct star icons HTML based on rating
        let starsHTML = '';
        const fullStars = Math.floor(p.rating);
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                starsHTML += '★';
            } else if (i === fullStars && p.rating % 1 !== 0) {
                starsHTML += '½';
            } else {
                starsHTML += '☆';
            }
        }

        card.innerHTML = `
            ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
            <div class="product-image-container">
                <img src="${p.image}" alt="${p.title}" class="product-image">
            </div>
            <a href="#" class="product-title" title="${p.title}">${p.title}</a>
            <div class="product-rating">
                <span class="stars">${starsHTML}</span>
                <span class="rating-count">${p.reviews}</span>
            </div>
            <div class="product-price-row">
                <span class="price-symbol">$</span>
                <span class="price-whole">${p.priceWhole}</span>
                <span class="price-fraction">${p.priceFraction}</span>
                ${p.originalPrice ? `<span class="price-original">$${p.originalPrice}</span>` : ''}
            </div>
            <button class="btn-add-to-cart" id="btn-${p.id}" onclick="addToCart('${p.id}')">Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}

// Add to shopping cart with simple bouncing animation
window.addToCart = function(productId) {
    cartItemCount++;
    cartCountBadge.textContent = cartItemCount;

    // Add bounce animation
    cartCountBadge.classList.add('bounce');
    setTimeout(() => {
        cartCountBadge.classList.remove('bounce');
    }, 400);
};

// Live filter function based on category and search input
function filterProducts() {
    const query = searchInput.value.toLowerCase().trim();
    const category = categorySelect.value;

    const filtered = products.filter(p => {
        const matchesCategory = (category === 'all' || p.category === category);
        const matchesQuery = p.title.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
    });

    renderProducts(filtered);
}

// Search inputs listeners
searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);

// Smooth scroll to top
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Initialize grid on load
renderProducts(products);