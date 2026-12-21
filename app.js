
// =====================================
// 1. DỮ LIỆU 3 TOUR DU LỊCH
// =====================================

const tours = [
    {
        id: 1,
        name: "Tour Hạ Long 2N1Đ",
        description: "Du thuyền, tham quan vịnh và hang động.",
        price: 2990000,
        image: "assets/images/item-01.jpg"
    },
    {
        id: 2,
        name: "Tour Hội An 3N2Đ",
        description: "Phố cổ, làng nghề và ẩm thực đặc sắc.",
        price: 4290000,
        image: "assets/images/item-02.jpg"
    },
    {
        id: 3,
        name: "Tour Sa Pa 3N2Đ",
        description: "Ruộng bậc thang, Fansipan và bản làng.",
        price: 4990000,
        image: "assets/images/item-03.jpg"
    }
];

// Giỏ hàng ban đầu rỗng
let cart = [];

// =====================================
// 2. ĐỊNH DẠNG TIỀN
// =====================================

function formatMoney(amount) {
    return amount.toLocaleString("vi-VN") + " đ";
}

// =====================================
// 3. THÊM TOUR VÀO GIỎ
// =====================================

function addToCart(id) {

    const tour = tours.find(item => item.id === id);

    if (!tour) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...tour,
            quantity: 1
        });
    }

    renderCart();
}

// =====================================
// 4. TĂNG SỐ LƯỢNG
// =====================================

function increaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    renderCart();
}

// =====================================
// 5. GIẢM SỐ LƯỢNG
// =====================================

function decreaseQuantity(id) {

    const item = cart.find(item => item.id === id);

    if (item && item.quantity > 1) {
        item.quantity--;
    }

    renderCart();
}

// =====================================
// 6. XÓA MỘT TOUR
// =====================================

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();
}

// =====================================
// 7. XÓA TOÀN BỘ GIỎ HÀNG
// =====================================

function clearCart() {

    cart = [];

    renderCart();
}

// =====================================
// 8. HIỂN THỊ GIỎ HÀNG
// =====================================

function renderCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const grandTotal = document.getElementById("grand-total");

    let totalQuantity = 0;
    let totalMoney = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <tr>
                <td colspan="5" class="text-center">
                    Giỏ hàng đang trống
                </td>
            </tr>
        `;

    } else {

        cartItems.innerHTML = cart.map(item => {

            const subtotal = item.price * item.quantity;

            totalQuantity += item.quantity;
            totalMoney += subtotal;

            return `
                <tr>
                    <td>
                        <div class="cart-product">
                            <img src="${item.image}" alt="${item.name}">
                            <strong>${item.name}</strong>
                        </div>
                    </td>

                    <td>${formatMoney(item.price)}</td>

                    <td>
                        <div class="quantity-control">
                            <button onclick="decreaseQuantity(${item.id})"
                                aria-label="Giảm số lượng">−</button>

                            <span>${item.quantity}</span>

                            <button onclick="increaseQuantity(${item.id})"
                                aria-label="Tăng số lượng">+</button>
                        </div>
                    </td>

                    <td class="subtotal">
                        ${formatMoney(subtotal)}
                    </td>

                    <td>
                        <button class="remove-btn"
                            onclick="removeFromCart(${item.id})">
                            Xóa
                        </button>
                    </td>
                </tr>
            `;

        }).join("");

    }

    // Cập nhật tổng số khách
    cartCount.textContent = totalQuantity;

    // Cập nhật tổng tiền
    grandTotal.textContent = formatMoney(totalMoney);
}

// =====================================
// 9. KIỂM TRA CHECKOUT
// =====================================

document.getElementById("checkout-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        // Lấy dữ liệu form
        const fullName = document.getElementById("fullName").value.trim();

        const email = document.getElementById("email").value.trim();

        const phone = document.getElementById("phone").value.trim();

        const nameError = document.getElementById("name-error");

        const emailError = document.getElementById("email-error");

        const phoneError = document.getElementById("phone-error");

        const message = document.getElementById("checkout-message");

        // Xóa thông báo cũ
        nameError.textContent = "";
        emailError.textContent = "";
        phoneError.textContent = "";
        message.textContent = "";

        let isValid = true;

        // Kiểm tra họ tên
        if (fullName === "") {

            nameError.textContent = "Vui lòng nhập họ và tên.";

            isValid = false;
        }

        // Kiểm tra Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            emailError.textContent = "Email không hợp lệ.";

            isValid = false;
        }

        // Kiểm tra số điện thoại
        const phoneRegex = /^[0-9]{10}$/;

        if (!phoneRegex.test(phone)) {

            phoneError.textContent = "Số điện thoại phải gồm đúng 10 chữ số.";

            isValid = false;
        }

        // Kiểm tra giỏ hàng
        if (cart.length === 0) {

            message.textContent = "Vui lòng thêm tour vào giỏ hàng.";

            message.style.color = "#dc3545";

            isValid = false;
        }

        // Nếu dữ liệu không hợp lệ
        if (!isValid) {
            return;
        }

        // Tính tổng tiền
        const total = cart.reduce((sum, item) => {
            return sum + item.price * item.quantity;
        }, 0);

        // Thông báo đặt tour thành công
        message.style.color = "green";

        message.innerHTML = `
            Đặt tour thành công!<br>
            Cảm ơn ${fullName}.<br>
            Tổng tiền: ${formatMoney(total)}
        `;

        // Không gửi dữ liệu lên server
        // Xóa giỏ hàng sau khi đặt tour
        cart = [];

        renderCart();

        this.reset();

    });

// =====================================
// 10. KHỞI TẠO WEBSITE
// =====================================

renderCart();
>>>>>>> 1eac00f (Update Travel Explorer website)
