// ===================== API =====================
const API = "/api/Banh";





// ===================== LOAD SẢN PHẨM =====================
async function loadProducts() {
    const productList = document.getElementById("productList");
    if (!productList) return;

    try {
        const response = await fetch(API);
        const products = await response.json();
        productList.innerHTML = "";

        products.forEach(product => {
            productList.innerHTML += `
                <div class="card">
                    <img src="${product.image}">
                    <div class="card-body">
                        <div class="card-title">${product.name}</div>
                        <div>${product.description}</div>
                        <div class="price">${product.price} VNĐ</div>
                        
                        <button class="btn" onclick="handleAddToCart(${product.id})">
                            Thêm vào giỏ
                        </button>
                        
                        <button class="btn" onclick="goToDetail(${product.id})">
                            Xem chi tiết
                        </button>
                    </div>
                </div>
            `;
        });
    } catch (err) {
        console.error("Lỗi load sản phẩm:", err);
    }
}


// ===================== LOGIN / LOGOUT =====================
function goToLogin() {
    window.location.replace("login.html");
}

function logout() {
    localStorage.clear();
    sessionStorage.clear();
    window.location.replace("index.html?v=" + Date.now());
}


// ===================== CHUYỂN TRANG & LẤY ID =====================
function goToDetail(id) {
    window.location.href = `product-detail.html?id=${id}`;
}

function getProductId() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("id");
}


// ===================== LOAD CHI TIẾT SẢN PHẨM =====================
async function loadProductDetail() {
    const box = document.getElementById("productDetail");
    if (!box) return;

    const id = getProductId();
    if (!id) return;

    try {
        const res = await fetch(`${API}/${id}`);
        const product = await res.json();

        box.innerHTML = `
            <div class="detail-card">
                <div class="detail-left">
                    <img src="${product.image}">
                </div>
                <div class="detail-right">
                    <h2>${product.name}</h2>
                    <p class="desc">${product.description}</p>
                    <div class="price">${product.price} VNĐ</div>

                    <div class="product-info">
                        <h4>📄 Mô tả chi tiết</h4>
                        <p>${product.description}</p>
                        <h4>🍰 Thông tin thêm</h4>
                        <ul>
                            <li>✔ Nguyên liệu tươi</li>
                            <li>✔ Làm trong ngày</li>
                        </ul>
                    </div>

                    <div class="quantity-box">
                        <button onclick="decrease()">-</button>
                        <input type="text" id="qty" value="1">
                        <button onclick="increase()">+</button>
                    </div>

                    <button class="btn" onclick="handleAddToCart(${product.id})">
                        Thêm vào giỏ
                    </button>
                </div>
            </div>
        `;
    } catch (err) {
        console.error("Lỗi load chi tiết:", err);
    }
}


// ===================== QUANTITY =====================
function increase() {
    let qty = document.getElementById("qty");
    qty.value = parseInt(qty.value) + 1;
}

function decrease() {
    let qty = document.getElementById("qty");
    if (parseInt(qty.value) > 1) {
        qty.value = parseInt(qty.value) - 1;
    }
}


// ===================== GIỎ HÀNG (THÊM & ĐẾM) =====================
function handleAddToCart(productId) {
    const isUserLoggedIn = localStorage.getItem("currentUser");

    if (!isUserLoggedIn) {
        alert("Bạn phải đăng nhập để thêm sản phẩm vào giỏ hàng!");
        goToLogin();
        return;
    }

    const qtyInput = document.getElementById("qty");
    const quantity = qtyInput ? parseInt(qtyInput.value) : 1;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let existingItem = cart.find(item => item.productId == productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId: productId, quantity: quantity });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Đã thêm " + quantity + " sản phẩm vào giỏ hàng thành công!");
}

// ===================== CART COUNT (BẢN CẬP NHẬT CHỈ ĐẾM LOẠI SẢN PHẨM) =====================
function updateCartCount() {
    const badge = document.getElementById("cartCount");
    if (!badge) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // XÓA CODE CŨ: Đếm tổng số lượng (reduce)
    // THAY BẰNG CODE MỚI: Chỉ lấy độ dài của mảng cart (mỗi loại sản phẩm là 1 phần tử trong mảng)
    let total = cart.length;

    badge.textContent = total;
}


// ===================== KIỂM TRA & HIỂN THỊ ĐÚNG HEADER =====================
function renderHeader() {
    const isUserLoggedIn = localStorage.getItem("currentUser");

    const menu = document.getElementById("dynamicMenu");
    const navRight = document.getElementById("dynamicNavRight");

    if (!menu || !navRight) return; 

    if (isUserLoggedIn) {
        menu.innerHTML = `
            <a href="customerIndex.html">Trang chủ</a>
            <a href="order-history.html">Đơn hàng</a>
            <a href="points.html">Điểm</a>
        `;
        navRight.innerHTML = `
            <div class="cart" onclick="goToCart()">🛒 <span id="cartCount" class="cart-badge">0</span></div>
            <button class="btn" style="background:#ff4d4f; color:white; padding: 8px 15px; border:none; border-radius:8px; cursor:pointer;" onclick="logout()">Đăng xuất</button>
        `;
    } else {
        menu.innerHTML = `
            <a href="index.html">Trang chủ</a>
            <a href="index.html#products">Sản phẩm</a>
            <a href="index.html#about">Giới thiệu</a>
            <a href="index.html#contact">Liên hệ</a>
        `;
        navRight.innerHTML = `
            <div class="cart" onclick="goToCart()">🛒 <span id="cartCount" class="cart-badge">0</span></div>
            <button class="btn" style="padding: 8px 15px; border:none; border-radius:8px; cursor:pointer;" onclick="goToLogin()">Đăng nhập</button>
        `;
    }
}


// ===================== REVIEW =====================
function addReview() {
    const id = getProductId();
    const rating = document.getElementById("rating")?.value;
    const comment = document.getElementById("comment")?.value;

    if (!rating || !comment) return;

    let list = JSON.parse(localStorage.getItem("reviews")) || [];
    list.push({ productId: id, rating, comment });
    localStorage.setItem("reviews", JSON.stringify(list));
    loadReviews();
}

function loadReviews() {
    const listBox = document.getElementById("reviewList");
    if (!listBox) return;

    const id = getProductId();
    const reviews = JSON.parse(localStorage.getItem("reviews")) || [];
    listBox.innerHTML = "";

    reviews
        .filter(r => r.productId == id)
        .forEach(r => {
            listBox.innerHTML += `<div class="review-item">⭐ ${r.rating} - ${r.comment}</div>`;
        });
}


// ===================== SCROLL MENU =====================
window.addEventListener("scroll", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-menu a");
    let current = "";

    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.clientHeight;
        if (window.scrollY >= top && window.scrollY < top + height) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
    renderHeader(); // Vẽ Header trước tiên
    loadProducts();
    loadProductDetail();
    loadReviews();
    updateCartCount(); // Đếm giỏ hàng (nếu có)
});
// ===================== CHUYỂN SANG TRANG GIỎ HÀNG =====================
function goToCart() {
    const isUserLoggedIn = localStorage.getItem("currentUser");

    // Nếu chưa đăng nhập thì bắt đăng nhập
    if (!isUserLoggedIn) {
        alert("Bạn phải đăng nhập để xem giỏ hàng!");
        goToLogin();
        return;
    }

    // Nếu đã đăng nhập thì chuyển sang trang giỏ hàng (giả sử tên file là cart.html)
    window.location.href = "cart.html";
}