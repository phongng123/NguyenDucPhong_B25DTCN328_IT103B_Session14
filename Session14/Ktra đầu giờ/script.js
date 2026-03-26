// Truy xuất DOM
const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// Lắng nghe sự kiện submit
loginForm.addEventListener("submit", function(event) {

// Ngăn reload trang
event.preventDefault();

    // Thu thập dữ liệu
const emailValue = emailInput.value;
const passwordValue = passwordInput.value;

// Tạo object user
const user = {
    email: emailValue,
    password: passwordValue
};

// In ra console
    console.log("user:", user);
});