// Add to cart functionality with cart panel rendering and WhatsApp checkout
const cartItems = [];

function formatPriceText(priceText) {
    // Try to extract numeric part (handles 'Rs 3,299.00' or similar)
    const match = priceText.replace(/,/g, '').match(/\d+(?:\.\d+)?/);
    return match ? match[0] : priceText;
}

function renderCart() {
    const listEl = document.getElementById('cart-list');
    const countEl = document.getElementById('cart-count');
    const totalEl = document.getElementById('cart-total');
    listEl.innerHTML = '';

    let total = 0;
    cartItems.forEach((it, idx) => {
        const li = document.createElement('li');
        const left = document.createElement('div');
        left.style.display = 'flex';
        left.style.alignItems = 'center';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'item-name';
        nameSpan.textContent = `${idx + 1}. ${it.name}`;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'cart-remove';
        removeBtn.setAttribute('aria-label', `Remove ${it.name}`);
        removeBtn.textContent = '✖';
        removeBtn.addEventListener('click', () => {
            cartItems.splice(idx, 1);
            renderCart();
            // if cart empty, optionally hide panel
            if (cartItems.length === 0) document.getElementById('cart-panel').classList.add('hidden');
        });

        left.appendChild(nameSpan);
        left.appendChild(removeBtn);

        const priceSpan = document.createElement('span');
        priceSpan.className = 'item-price';
        priceSpan.textContent = `Rs ${it.price}`;

        li.appendChild(left);
        li.appendChild(priceSpan);
        listEl.appendChild(li);

        // sum numeric price
        const num = parseFloat(it.price.toString().replace(/,/g, '')) || 0;
        total += num;
    });

    countEl.textContent = `(${cartItems.length})`;
    totalEl.textContent = `Total: Rs ${total.toLocaleString()}`;
}

// Use event delegation for add-to-cart buttons inside product cards
document.addEventListener('click', (e) => {
    const button = e.target.closest('.add-to-cart');
    if (!button) return;

    // ensure this add-to-cart is part of a product card (avoid catching cart checkout button)
    const card = button.closest('.product-card');
    if (!card) return;

    const productName = card.querySelector('h4').textContent;
    const productPriceRaw = card.querySelector('.price').textContent;
    const productPrice = formatPriceText(productPriceRaw);

    cartItems.push({ name: productName, price: productPrice });

    // Visual feedback
    const originalText = button.textContent;
    button.textContent = '✓ Added!';
    button.style.background = 'linear-gradient(135deg, #4caf50 0%, #66bb6a 100%)';

    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1500);

    renderCart();
    // show cart when item added
    document.getElementById('cart-panel').classList.remove('hidden');

    console.log('Cart updated:', cartItems);
});

// Newsletter subscription
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;
        
        if (email) {
            alert(`Thanks for subscribing with ${email}! Check your inbox for exclusive offers.`);
            emailInput.value = '';
        }
    });
}

// Header icon interactions
document.querySelectorAll('.header-icons i').forEach(icon => {
    icon.addEventListener('click', function() {
        const iconClass = this.classList[1];

        if (iconClass === 'fa-search') {
            alert('Search feature coming soon!');
        } else if (iconClass === 'fa-user') {
            alert('Login/Account feature coming soon!');
        } else if (iconClass === 'fa-heart') {
            this.style.color = this.style.color === 'rgb(255, 152, 0)' ? '#333' : '#ff9800';
        } else if (iconClass === 'fa-shopping-bag') {
            // toggle cart panel
            document.getElementById('cart-panel').classList.toggle('hidden');
        }
    });
});

// Category filter (placeholder)
document.querySelectorAll('.cat-item').forEach(item => {
    item.addEventListener('click', function() {
        alert(`Filtering by: ${this.textContent}`);
    });
});

// Cart panel controls
const closeCartBtn = document.getElementById('close-cart');
if (closeCartBtn) closeCartBtn.addEventListener('click', () => {
    document.getElementById('cart-panel').classList.add('hidden');
});

const checkoutBtn = document.getElementById('checkout-whatsapp');
if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
    if (cartItems.length === 0) {
        alert('Your cart is empty. Add items first.');
        return;
    }

    // Build message using newline characters, then encode
    let msg = 'New Order from Website:\n';
    cartItems.forEach((it, idx) => {
        msg += `${idx + 1}. ${it.name} - Rs ${it.price}\n`;
    });
    // total
    const totalText = document.getElementById('cart-total').textContent;
    msg += `\n${totalText}`;

    const phone = '923126691001'; // merchant phone number (use country code, no +)
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;

    // open WhatsApp chat
    window.open(url, '_blank');
});

// Smooth scroll for navigation links
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        if (link.getAttribute('href') === '#') {
            e.preventDefault();
        }
    });
});

console.log('Sadi Fragrances website loaded successfully!');