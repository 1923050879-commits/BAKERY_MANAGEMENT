function showPassword(){

    let password =
        document.getElementById("password");

    if(password.type == "password"){

        password.type = "text";
    }
    else{

        password.type = "password";
    }
}

async function login() {
    // 1. Lấy giá trị và xóa khoảng trắng thừa bằng .trim()
    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    console.log("Username nhập vào:", username);
    console.log("Password nhập vào:", password);

    // 2. CHẶN KHÔNG CHO ĐỂ TRỐNG: Nếu 1 trong 2 ô rỗng thì dừng lại luôn
    if (username === "" || password === "") {
        alert("Vui lòng nhập đầy đủ tài khoản và mật khẩu!");
        return; 
    }

    try {
        // 3. Gọi API Đăng nhập
        const response = await fetch("/api/Auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        console.log("Mã trạng thái API:", response.status);

        // 4. Nếu Backend báo lỗi (400, 401, v.v...)
        if (response.status === 400 || response.status === 401) {
            alert("Sai tài khoản hoặc mật khẩu!");
            return;
        }
        
        // Phòng trường hợp lỗi hệ thống khác (ví dụ lỗi 500)
        if (!response.ok) {
            alert("Đăng nhập thất bại. Vui lòng thử lại sau!");
            return;
        }

        // 5. Đọc dữ liệu user từ API khi đã đăng nhập thành công
        const user = await response.json();
        console.log("Dữ liệu User nhận về:", user);

        // Kiểm tra xem dữ liệu trả về có hợp lệ và có chứa quyền (role) không
        if (!user || !user.role) {
            alert("Tài khoản không hợp lệ hoặc thiếu quyền truy cập!");
            return;
        }

        // 6. PHÂN QUYỀN ĐIỀU HƯỚNG CHÍNH XÁC
        if (user.role === "Admin") {
            alert("Đăng nhập thành công với quyền Admin!");
            window.location.href = "adminIndex.html";
        } 
        else if (user.role === "Customer") { 
            alert("Đăng nhập thành công!");

            // 1. Lưu tên tài khoản đang hoạt động
            localStorage.setItem("currentUser", username); 

            // 2. KHỞI TẠO ĐIỂM NGAY TẠI ĐÂY (Nếu tài khoản này chưa từng có điểm)
            const userPointsKey = "userPoints_" + username;
            const pointsHistoryKey = "pointsHistory_" + username;

            if (localStorage.getItem(userPointsKey) === null) {
                localStorage.setItem(userPointsKey, "85"); // Tặng 85 điểm làm vốn
                
                // Tạo luôn lịch sử mặc định ban đầu cho tài khoản này
                const sampleHistory = [
                    { date: new Date().toLocaleString(), note: "Tích điểm thưởng đăng ký tài khoản", change: "+50" },
                    { date: new Date().toLocaleString(), note: "Tích điểm thưởng hoàn thành cập nhật hồ sơ", change: "+35" }
                ];
                localStorage.setItem(pointsHistoryKey, JSON.stringify(sampleHistory));
            }

            window.location.href = "customerIndex.html";
        }
        else {
            alert("Quyền truy cập không hợp lệ!");
        }

    } catch (error) {
        // Phòng trường hợp Backend chưa bật hoặc mất kết nối mạng
        console.error("Lỗi kết nối API:", error);
        alert("Không thể kết nối đến máy chủ đăng nhập!");
    }
}

