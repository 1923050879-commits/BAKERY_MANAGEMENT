let editingId = null;

// ==========================================
// 1. QUẢN LÝ ĐÓNG / MỞ FORM POPUP
// ==========================================
function openAddForm() {
    document.getElementById("popupForm").style.display = "flex";
}

function closeForm() {
    document.getElementById("popupForm").style.display = "none";

    // Reset lại form và trạng thái khi đóng
    editingId = null;
    document.getElementById("cakeName").value = "";
    document.getElementById("cakePrice").value = "";
    document.getElementById("cakeImage").value = "";
    document.getElementById("cakeDescription").value = "";
}

// ==========================================
// 2. TẢI VÀ HIỂN THỊ DANH SÁCH BÁNH
// ==========================================
async function loadProducts() {
    // SỬA Ở ĐÂY: Chỉ dùng '/api/Banh'
    const response = await fetch(`/api/Banh`);
    const products = await response.json();
    const productList = document.getElementById("productList");

    productList.innerHTML = "";

    products.forEach(product => {
        // Cấu trúc HTML mới khớp với CSS của Admin
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                
                <div class="product-info">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">${product.price.toLocaleString('vi-VN')} VNĐ</div>
                    <div style="font-size: 14px; color: #666; margin-bottom: 15px; line-height: 1.5;">
                        ${product.description}
                    </div>
                    
                    <div class="admin-actions">
                        <button class="btn-edit" onclick='editProduct(${JSON.stringify(product)})'>
                            Sửa
                        </button>
                        <button class="btn-delete" onclick='deleteProduct(${product.id})'>
                            Xóa
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// ==========================================
// ==========================================
// 3. THÊM HOẶC CẬP NHẬT BÁNH
// ==========================================
async function addCake() {
    try {
        const name = document.getElementById("cakeName").value;
        // Bắt buộc chuyển giá tiền về dạng số (nếu để trống sẽ tự hiểu là 0)
        const price = parseFloat(document.getElementById("cakePrice").value) || 0;
        const image = document.getElementById("cakeImage").value;
        const description = document.getElementById("cakeDescription").value;

        // Bắt lỗi nếu quên nhập tên bánh
        if (!name) {
            alert("Vui lòng nhập tên bánh!");
            return;
        }

        const product = {
            name: name,
            price: price,
            image: image,
            description: description
        };

        let response;

        if (editingId == null) {
            // THÊM MỚI
            response = await fetch(`/api/Banh`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });
        } else {
            // CẬP NHẬT (SỬA)
            response = await fetch(`/api/Banh/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(product)
            });
            editingId = null; // Sửa xong thì reset ID
        }

        // Nếu API báo lỗi (Ví dụ: 400, 404, 500...)
        if (!response.ok) {
            alert("Backend từ chối lưu! Mã lỗi: " + response.status);
            console.error("Chi tiết lỗi:", await response.text());
            return; // Dừng lại không làm tiếp
        }

        // Nếu thành công
        closeForm();
        loadProducts();
        alert("Đã lưu bánh thành công!");

    } catch (error) {
        alert("Lỗi không thể kết nối đến Backend: " + error.message);
    }
}

// ==========================================
// 4. CHUẨN BỊ DỮ LIỆU ĐỂ SỬA BÁNH
// ==========================================
function editProduct(product) {
    editingId = product.id;

    // Đổ dữ liệu cũ vào các ô nhập liệu
    document.getElementById("cakeName").value = product.name;
    document.getElementById("cakePrice").value = product.price;
    document.getElementById("cakeImage").value = product.image;
    document.getElementById("cakeDescription").value = product.description;

    // Mở popup lên
    openAddForm();
}

// ==========================================
// 5. XÓA BÁNH
// ==========================================
async function deleteProduct(id) {
    // Thêm một bước xác nhận nhỏ trước khi xóa để tránh lỡ tay bấm nhầm
    if (confirm("Bạn có chắc chắn muốn xóa loại bánh này không?")) {
        // SỬA Ở ĐÂY
        await fetch(`/api/Banh/${id}`, {
            method: "DELETE"
        });
        loadProducts();
    }
}

// ==========================================
// 6. ĐĂNG XUẤT
// ==========================================
function logout() {
    localStorage.removeItem("user");
    window.location.href = "index.html";
}

// Chạy hàm loadProducts() lần đầu tiên khi trang vừa mở lên
loadProducts();