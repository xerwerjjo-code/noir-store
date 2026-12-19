
const products = [
    {
        id: 1,
        name: "Classic Jacket",
        description: "Премиальная куртка",
        price: 5990,
        category: "Верхняя одежда",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
    },
    {
        id: 2,
        name: "Urban Hoodie",
        description: "Худи свободного кроя",
        price: 3490,
        category: "Худи",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 3,
        name: "Essential Shirt",
        description: "Базовая рубашка",
        price: 2990,
        category: "Футболки",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
    },
    {
        id: 4,
        name: "Street Jeans",
        description: "Джинсы свободного кроя",
        price: 4490,
        category: "Брюки",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
    },
    {
        id: 5,
        name: "Premium Sneakers",
        description: "Стильные кроссовки",
        price: 6990,
        category: "Обувь",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },
    {
        id: 6,
        name: "Black T-Shirt",
        description: "Футболка из хлопка",
        price: 1990,
        category: "Футболки",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 7,
        name: "Classic Pants",
        description: "Классические брюки",
        price: 3990,
        category: "Брюки",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700"
    },
    {
        id: 8,
        name: "NOIR Bag",
        description: "Минималистичная сумка",
        price: 2490,
        category: "Аксессуары",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"
    },
    {
        id: 9,
        name: "Urban Cap",
        description: "Кепка NOIR",
        price: 1490,
        category: "Аксессуары",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700"
    }
];

let cart = [];

const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const overlay = document.getElementById("overlay");

const formatPrice = price =>
    price.toLocaleString("ru-RU") + " ₽";

// Показываем товары
function renderProducts(list = products) {
    productsContainer.innerHTML = "";

    if (list.length === 0) {
        productsContainer.innerHTML =
            '<p class="empty-message">Товары не найдены.</p>';
        return;
    }

    list.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img class="product-image"
                 src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <h3>${product.name}</h3>
            <p>${product.description}</p>

            <div class="product-bottom">
                <strong>${formatPrice(product.price)}</strong>
                <button class="add-button"
                        data-id="${product.id}">
                    В КОРЗИНУ
                </button>
            </div>
        `;

        productsContainer.appendChild(card);
    });
}

// Добавление товара
productsContainer.addEventListener("click", event => {
    const button = event.target.closest(".add-button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const product = products.find(item => item.id === id);

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    renderCart();
});

// Рисуем корзину
function renderCart() {
    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-message">Корзина пока пуста.</p>';
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-item";

        row.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>${formatPrice(item.price)} × ${item.quantity}</p>
            </div>
            <button class="remove-button" data-id="${item.id}">
                Удалить
            </button>
        `;

        cartItems.appendChild(row);
    });

    cartCount.textContent = count;
    cartTotal.textContent = formatPrice(total);
}

// Удаление товара
cartItems.addEventListener("click", event => {
    const button = event.target.closest(".remove-button");

    if (!button) return;

    const id = Number(button.dataset.id);
    cart = cart.filter(item => item.id !== id);

    renderCart();
});

// Открытие и закрытие корзины
function openCart() {
    cartPanel.classList.remove("hidden");
    overlay.classList.remove("hidden");
}

function closeCart() {
    cartPanel.classList.add("hidden");
    overlay.classList.add("hidden");
}

document.getElementById("cartButton")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

// Поиск товаров
document.getElementById("searchInput")
    .addEventListener("input", event => {
        const query = event.target.value.toLowerCase();

        const filtered = products.filter(product =>
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query)
        );

        renderProducts(filtered);
    });

// Фильтр категорий
document.getElementById("categoryFilter")
    .addEventListener("change", event => {
        const category = event.target.value;

        const filtered = category === "all"
            ? products
            : products.filter(product =>
                product.category === category
            );

        renderProducts(filtered);
    });

// Демонстрационное оформление заказа
document.getElementById("checkoutButton")
    .addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Сначала добавь товары в корзину!");
            return;
        }

        alert("Это демонстрационный магазин. Настоящая оплата пока не подключена.");
    });

renderProducts();
renderCart();
