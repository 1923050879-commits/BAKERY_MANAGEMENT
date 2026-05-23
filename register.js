function showPassword(){

    const pass = document.getElementById("password");

    if(pass.type === "password"){
        pass.type = "text";
    }
    else{
        pass.type = "password";
    }
}

function checkPassword(){

    const password = document.getElementById("password").value;

    if(password.length >= 8){
        document.getElementById("rule1").classList.add("valid");
    }

    if(/[A-Z]/.test(password)){
        document.getElementById("rule2").classList.add("valid");
    }

    if(/[0-9]/.test(password)){
        document.getElementById("rule3").classList.add("valid");
    }
}

async function register(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const dataGửiĐi = {
        Username: username, 
        Password: password, 
        Role: "Customer"   
    };

    try {
        const response = await fetch("https://localhost:5054/api/Auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dataGửiĐi)
        });

        if (response.ok) {
            alert("Đăng ký thành công");
            window.location = "login.html";
        } else {
            const errorText = await response.text();
            alert("Lỗi: " + errorText);
        }
    } catch(error) {
        console.error(error);
        alert("Không kết nối được backend");
    }
}