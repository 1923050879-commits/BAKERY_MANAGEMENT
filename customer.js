async function loadProducts() {

    const API = "/api/Banh";

    const response = await fetch(API);
    const products = await response.json();

    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    if (!products || products.length === 0) {
        productList.innerHTML = "<p>Không có sản phẩm</p>";
        return;
    }

    products.forEach(product => {

        productList.innerHTML += `
            <div class="card">

                <img src="${product.image}" alt="${product.name}">

                <div class="card-body">

                    <div class="card-title">${product.name}</div>

                    <div>${product.description ?? ""}</div>

                    <div class="price">${product.price} VNĐ</div>

                    <button class="btn"
                        data-product='${JSON.stringify(product)}'
                        onclick="addToCart(JSON.parse(this.dataset.product))">
                        Thêm vào giỏ
                    </button>

                    <button class="btn" onclick="goToDetail(${product.id})">
                        Xem chi tiết
                    </button>

                </div>
            </div>
        `;
    });
}
function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // CHỈ ĐẾM SỐ ITEM (KHÔNG CỘNG quantity)
    let totalItems = cart.length;

    const cartCountElement = document.getElementById("cartCount");

    if (cartCountElement) {
        cartCountElement.innerText = totalItems;
    }
}
function addToCart(product) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem = cart.find(item => item.id == product.id);

    if (existingItem) {

        existingItem.quantity = (Number(existingItem.quantity) || 1) + 1;

        showToast("Đã tăng số lượng sản phẩm");

    } else {

        let cleanPrice =
            typeof product.price === "string"
                ? Number(product.price.replace(/\D/g, ""))
                : product.price;

        cart.push({
            id: product.id,
            name: product.name,
            price: cleanPrice,
            image: product.image,
            quantity: 1
        });

        showToast("Đã thêm vào giỏ hàng");
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}
function showToast(message) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

function goToDetail(id) {
    window.location.href = `product-detail.html?id=${id}`;
}

function goToLogin() {
    window.location = "login.html";
}

function goToCart() {
    window.location = "cart.html";
}

function logout() {
    localStorage.removeItem("user");
    window.location.replace("/index.html?v=" + new Date().getTime());
}

document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
    updateCartCount();
});