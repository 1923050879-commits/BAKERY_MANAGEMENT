// ===================== API =====================
const API = "/api/Banh";

// ===================== HÀM HIỂN THỊ GIỎ HÀNG =====================
async function loadCart() {
    // 1. Đọc giỏ hàng từ localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");

    if (!cartItems) return;

    // 2. Nếu giỏ hàng trống
    if (cart.length === 0) {
        cartItems.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 20px;">Giỏ hàng trống!</td></tr>`;
        if (totalPrice) totalPrice.innerHTML = `Tổng tiền: 0 VNĐ`;
        return;
    }

    // Đang tải dữ liệu...
    cartItems.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 20px;">Đang tải giỏ hàng...</td></tr>`;

    let html = "";
    let grandTotal = 0;

    // 3. Duyệt qua từng sản phẩm và gọi API để lấy hình ảnh, tên bánh, giá tiền
    for (let i = 0; i < cart.length; i++) {
        let item = cart[i];

        try {
            // Lấy id từ item.productId (theo cấu trúc lưu bên index.js)
            const id = item.productId || item.id;

            const response = await fetch(`${API}/${id}`);
            if (response.ok) {
                const product = await response.json();

                let price = typeof product.price === 'string'
                    ? parseInt(product.price.replace(/\D/g, ""))
                    : product.price;

                let quantity = parseInt(item.quantity) || 1;
                let itemTotal = price * quantity;
                grandTotal += itemTotal;

                html += `
                    <tr>
                        <td>
                            <img src="${product.image}" alt="${product.name}">
                        </td>
                        <td class="item-name">${product.name}</td>
                        <td class="item-price">${price.toLocaleString('vi-VN')} VNĐ</td>
                        <td>
                            <input type="number" 
                                min="1" 
                                value="${quantity}" 
                                onchange="updateQuantity(${i}, this.value)">
                        </td>
                        <td style="font-weight:bold; color: #7bc043;">${itemTotal.toLocaleString('vi-VN')} VNĐ</td>
                        <td>
                            <button class="btn-remove" onclick="removeItem(${i})">X</button>
                        </td>
                    </tr>
                `;
            }
        } catch (err) {
            console.error("Lỗi tải thông tin sản phẩm có ID " + item.productId, err);
        }
    }

    // 4. In ra HTML
    cartItems.innerHTML = html;

    if (totalPrice) {
        totalPrice.innerHTML = `Tổng cộng: ${grandTotal.toLocaleString('vi-VN')} VNĐ`;
    }
}

// ===================== CẬP NHẬT SỐ LƯỢNG & XÓA =====================
function updateQuantity(index, value) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let quantity = parseInt(value);

    if (isNaN(quantity) || quantity < 1) {
        quantity = 1;
    }

    // Cập nhật lại số lượng
    cart[index].quantity = quantity;

    // Lưu lại và vẽ lại giao diện
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Xóa 1 phần tử tại vị trí index
    cart.splice(index, 1);

    // Lưu lại và vẽ lại giao diện
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

// ===================== CÁC NÚT ĐIỀU HƯỚNG =====================
function delivery() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Giỏ hàng đang trống, không thể đặt hàng!");
        return;
    }

    // Chuyển sang trang thanh toán
    window.location.href = "checkout.html";
}

function goHome() {
    window.location.href = "customerIndex.html";
}

// ===================== INIT =====================
document.addEventListener("DOMContentLoaded", () => {
    loadCart();
});