const API_URL = "https://fakestoreapi.com/products"; 
let allProducts = [];
const GEL_RATE = 2.7;

async function getProducts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        allProducts = data.filter(p => p.category.includes("clothing"));
        renderProducts(allProducts);
    } catch (err) { console.error(err); }
}

function renderProducts(products) {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    grid.innerHTML = products.map(p => {
        const priceGEL = (p.price * GEL_RATE).toFixed(2);
        const safeTitle = p.title.replace(/'/g, "");
        return `
        <div class="product-card">
            <div class="img-container" onclick="location.href='details.html?id=${p.id}'" style="cursor:pointer">
                <img src="${p.image}">
            </div>
            <div class="p-info">
                <p style="font-size:10px; color:#e11d48; font-weight:800; text-transform:uppercase;">${p.category}</p>
                <h4 onclick="location.href='details.html?id=${p.id}'" style="font-size:14px; margin:8px 0; height:35px; overflow:hidden; cursor:pointer">${p.title}</h4>
                <p style="font-size:18px; font-weight:900;">${priceGEL} ₾</p>
                <p style="font-size:12px; margin-top:5px;">⭐ ${p.rating.rate}</p>
                <button class="add-btn" onclick="addToCart('${p.id}', '${safeTitle}', ${priceGEL}, '${p.image}')">კალათაში</button>
            </div>
        </div>`;
    }).join('');
}

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    const userNameElement = document.getElementById('userName');
    if (user && userNameElement) {
        userNameElement.innerText = "გამოსვლა";
    }
}

function handleAuthClick() {
    const user = localStorage.getItem('user');
    if (user) {
        localStorage.removeItem('user');
        location.reload();
    } else {
        location.href = 'auth.html';
    }
}

function addToCart(id, title, price, img) {
    const user = localStorage.getItem('user');
    if (!user) {
        alert("ნივთის დასამატებლად გთხოვთ გაიაროთ ავტორიზაცია!");
        location.href = 'auth.html';
        return;
    }
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const item = cart.find(i => i.id === id);
    if (item) item.qty++; else cart.push({id, title, price, img, qty: 1});
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartIcon();
}

const dropdown = document.getElementById('ratingDropdown');
if(dropdown) {
    const trigger = dropdown.querySelector('.select-trigger');
    const options = dropdown.querySelectorAll('.option');
    trigger.addEventListener('click', () => dropdown.classList.toggle('active'));
    options.forEach(opt => {
        opt.addEventListener('click', () => {
            trigger.querySelector('span').innerText = opt.innerText;
            dropdown.classList.remove('active');
            renderProducts(allProducts.filter(p => p.rating.rate >= opt.getAttribute('data-value')));
        });
    });
}

function filterByPrice(val) {
    document.getElementById('priceLabel').innerText = val;
    renderProducts(allProducts.filter(p => (p.price * GEL_RATE) <= val));
}

function filterByGender(gender) {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    if(event) event.target.classList.add('active');
    renderProducts(gender === 'all' ? allProducts : allProducts.filter(p => p.category.startsWith(gender)));
}

function searchProducts() {
    const term = document.getElementById('searchInput').value.toLowerCase();
    renderProducts(allProducts.filter(p => p.title.toLowerCase().includes(term)));
}

function updateCartIcon() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if(document.getElementById('cartCount')) document.getElementById('cartCount').innerText = cart.reduce((a, b) => a + b.qty, 0);
}

function checkAuth() {
    const user = JSON.parse(localStorage.getItem('user'));
    const userNameElement = document.getElementById('userName');
    
    if (user && userNameElement) {
        const displayName = user.name ? user.name : user.email.split('@')[0];
        userNameElement.innerText = `გამარჯობა, ${displayName}`;
        
        document.getElementById('userBtn').title = "გამოსვლა";
    }
}

function handleAuthClick() {
    const user = localStorage.getItem('user');
    if (user) {
        if(confirm("ნამდვილად გსურთ გამოსვლა?")) {
            localStorage.removeItem('user');
            location.reload();
        }
    } else {
        location.href = 'auth.html';
    }
}


checkAuth();
updateCartIcon();
getProducts();
checkAuth();
updateCartIcon();