const navbarNav = document.querySelector('.navbar-nav');
const hamburger = document.querySelector('#hamburger-menu');
const searchToggle = document.querySelector('#search-toggle');
const searchBox = document.querySelector('.search-box');
const searchInput = document.querySelector('#menu-search');
const cartToggle = document.querySelector('#cart-toggle');
const cartDrawer = document.querySelector('.cart-drawer');
const cartItems = document.querySelector('.cart-items');
const cartCount = document.querySelector('.cart-count');
const cartTotal = document.querySelector('.cart-total strong');
const checkoutButton = document.querySelector('.checkout-button');
const cart = new Map();

function setExpanded(button, expanded) {
    button.setAttribute('aria-expanded', String(expanded));
}

function closeNavigation() {
    navbarNav.classList.remove('active');
    setExpanded(hamburger, false);
}

function closeSearch() {
    searchBox.classList.remove('active');
    setExpanded(searchToggle, false);
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartDrawer.setAttribute('aria-hidden', 'true');
    setExpanded(cartToggle, false);
}

hamburger.addEventListener('click', () => {
    const isOpen = navbarNav.classList.toggle('active');
    setExpanded(hamburger, isOpen);
});

searchToggle.addEventListener('click', () => {
    const isOpen = searchBox.classList.toggle('active');
    setExpanded(searchToggle, isOpen);
    if (isOpen) searchInput.focus();
});

cartToggle.addEventListener('click', () => {
    const isOpen = cartDrawer.classList.toggle('active');
    cartDrawer.setAttribute('aria-hidden', String(!isOpen));
    setExpanded(cartToggle, isOpen);
});

document.querySelector('.drawer-close').addEventListener('click', closeCart);

document.querySelectorAll('.navbar-nav a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
});

document.addEventListener('click', (event) => {
    const target = event.target;
    if (!hamburger.contains(target) && !navbarNav.contains(target)) closeNavigation();
    if (!searchBox.contains(target) && !searchToggle.contains(target)) closeSearch();
    if (!cartDrawer.contains(target) && !cartToggle.contains(target) && !target.closest('.add-to-cart')) closeCart();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeNavigation();
        closeSearch();
        closeCart();
    }
});

function filterMenu() {
    const query = searchInput.value.trim().toLocaleLowerCase('id');
    let visibleCount = 0;

    document.querySelectorAll('.menu-card').forEach((card) => {
        const matches = card.dataset.name.toLocaleLowerCase('id').includes(query);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
    });

    document.querySelector('.no-results').hidden = visibleCount > 0;
}

searchInput.addEventListener('input', filterMenu);
searchBox.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#menu').scrollIntoView({ behavior: 'smooth' });
    closeSearch();
});

function formatRupiah(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(amount);
}

function renderCart() {
    cartItems.replaceChildren();
    let itemCount = 0;
    let total = 0;

    if (cart.size === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'cart-empty';
        emptyMessage.textContent = 'Keranjang masih kosong.';
        cartItems.append(emptyMessage);
    }

    cart.forEach((item) => {
        itemCount += item.quantity;
        total += item.price * item.quantity;

        const line = document.createElement('li');
        line.className = 'cart-line';
        const itemName = document.createElement('span');
        itemName.textContent = `${item.name} × ${item.quantity}`;
        const itemPrice = document.createElement('strong');
        itemPrice.textContent = formatRupiah(item.price * item.quantity);
        line.append(itemName, itemPrice);
        cartItems.append(line);
    });

    cartCount.textContent = String(itemCount);
    cartTotal.textContent = formatRupiah(total);
    checkoutButton.disabled = itemCount === 0;
}

document.querySelectorAll('.add-to-cart').forEach((button) => {
    button.addEventListener('click', () => {
        const { name, price } = button.dataset;
        const existingItem = cart.get(name);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.set(name, { name, price: Number(price), quantity: 1 });
        }

        renderCart();
        cartDrawer.classList.add('active');
        cartDrawer.setAttribute('aria-hidden', 'false');
        setExpanded(cartToggle, true);
    });
});

checkoutButton.addEventListener('click', () => {
    if (cart.size > 0) {
        window.alert('Terima kasih! Pesanan Anda siap dilanjutkan melalui kasir Kenangan Pagi.');
    }
});

document.querySelector('.contact-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector('#contact-name').value.trim();
    document.querySelector('.form-feedback').textContent =
        `Terima kasih, ${name}! Formulir berhasil divalidasi (belum terhubung ke layanan pengiriman).`;
    event.currentTarget.reset();
});

renderCart();
